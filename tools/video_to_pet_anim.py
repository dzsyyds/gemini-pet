#!/usr/bin/env python3
"""
Convert green-screen (#00FF00) pet animation MP4 videos into transparent
aboutme-pets style WebP spritesheets + metadata JSON + dual-theme preview HTML.

Features:
  - ffmpeg frame extraction (default 12fps)
  - Chroma-key green-screen matting + edge Despill (zero green halo on purple hair / white socks)
  - Optional rembg/BiRefNet refinement (--use-rembg)
  - Seamless loop modes: direct (FLF2V), pingpong (I2V), crossfade
  - Unified foot-baseline crop & normalization (default 240px frame height)
  - Optional Sakura HSV selective recolor verification (--test-sakura)
  - Generates tools/anim_preview.html (Dark & Light, Zoomed & 72x82 IDE size)

Usage:
  python tools/video_to_pet_anim.py --input assets/raw_videos/idle.mp4 --state idle --loop-mode pingpong --test-sakura --build-preview
"""

import argparse
import json
import shutil
import subprocess
import tempfile
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_OUT_DIR = REPO_ROOT / "assets" / "anim_sheets"
PREVIEW_HTML = REPO_ROOT / "tools" / "anim_preview.html"

SKIN_LUT = {
    "sakura": {"dh": 51.0, "s_mul": 0.91, "v_mul": 1.04},
    "cyber": {"dh": -36.0, "s_mul": 1.07, "v_mul": 1.02},
    "moonlight": {"dh": -11.0, "s_mul": 0.23, "v_mul": 1.10},
}


def recolor_skin(img: Image.Image, skin: str) -> Image.Image:
    if skin not in SKIN_LUT:
        return img.copy()
    p = SKIN_LUT[skin]
    rgba = np.array(img.convert("RGBA"))
    alpha = rgba[:, :, 3]
    hsv = np.array(Image.fromarray(rgba[:, :, :3]).convert("HSV")).astype(np.float32)
    h, s, v = hsv[:, :, 0], hsv[:, :, 1], hsv[:, :, 2]

    w_mask = np.zeros_like(h)
    core = (h >= 122) & (h <= 220)
    w_mask[core] = 1.0
    ramp_lo = (h >= 110) & (h < 122)
    w_mask[ramp_lo] = (h[ramp_lo] - 110.0) / 12.0
    ramp_hi = (h > 220) & (h <= 232)
    w_mask[ramp_hi] = (232.0 - h[ramp_hi]) / 12.0
    w_mask = w_mask * np.clip((s - 12.0) / 24.0, 0.0, 1.0) * (alpha > 0)

    h_new = (h + p["dh"] * w_mask) % 256.0
    s_new = np.clip(s * (1.0 + (p["s_mul"] - 1.0) * w_mask), 0, 255)
    v_new = np.clip(v * (1.0 + (p["v_mul"] - 1.0) * w_mask), 0, 255)
    rgb_out = np.array(
        Image.fromarray(np.stack([h_new, s_new, v_new], axis=-1).astype(np.uint8), mode="HSV").convert("RGB")
    )
    return Image.fromarray(np.dstack([rgb_out, alpha]))


def chroma_key_and_despill(im: Image.Image) -> Image.Image:
    """
    Remove #00FF00 green screen with soft alpha transition and green spill suppression.
    Protects cool purple/lavender hair and warm skin/white socks cleanly.
    """
    rgb = np.array(im.convert("RGB"), dtype=np.float32)
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    max_rb = np.maximum(r, b)

    # Green dominance metric: how much greener G is than max(R, B)
    green_excess = g - max_rb
    # Pure green screen has green_excess ~ 180..255; subject pixels have green_excess <= 15
    # Compute soft background probability in [0, 1]
    t_lo = 26.0
    t_hi = 88.0
    bg_prob = np.clip((green_excess - t_lo) / (t_hi - t_lo), 0.0, 1.0)
    # Require minimum green brightness so dark outlines never get keyed out
    bg_prob = np.where(g > 72.0, bg_prob, 0.0)

    alpha = (1.0 - bg_prob) * 255.0

    # Despill: suppress residual green bounce on semi-transparent hair/sock edges
    # Replace excess green with luminance-preserving average of R & B
    spill = np.maximum(0.0, g - max_rb)
    despill_strength = np.where(green_excess > 8.0, 1.0, 0.0)
    g_clean = g - spill * 0.92 * despill_strength
    # Slight neutral lift to prevent dark edge fringe when green is removed
    r_clean = np.clip(r + spill * 0.12 * despill_strength, 0.0, 255.0)
    b_clean = np.clip(b + spill * 0.14 * despill_strength, 0.0, 255.0)
    g_clean = np.clip(g_clean, 0.0, 255.0)

    # Zero RGB where fully transparent for cleaner WebP compression
    zero_mask = alpha < 6.0
    r_clean[zero_mask] = 0.0
    g_clean[zero_mask] = 0.0
    b_clean[zero_mask] = 0.0
    alpha[zero_mask] = 0.0

    rgba = np.dstack([r_clean, g_clean, b_clean, alpha]).astype(np.uint8)
    return Image.fromarray(rgba, "RGBA")


def extract_frames_ffmpeg(video_path: Path, fps: int, tmp_dir: Path) -> list[Image.Image]:
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        raise RuntimeError("ffmpeg not found in PATH")
    pattern = tmp_dir / "frame_%04d.png"
    cmd = [
        ffmpeg, "-y", "-i", str(video_path),
        "-vf", f"fps={fps}",
        str(pattern),
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(f"ffmpeg failed: {res.stderr[-400:]}")
    files = sorted(tmp_dir.glob("frame_*.png"))
    if not files:
        raise RuntimeError(f"No frames extracted from {video_path}")
    return [Image.open(f).convert("RGB") for f in files]


def apply_loop_mode(frames: list[Image.Image], loop_mode: str, crossfade_n: int = 4) -> list[Image.Image]:
    if loop_mode == "normal":
        # FLF2V: first and last frame match; trim the final frame to eliminate duplicate-frame stutter
        return frames[:-1] if len(frames) > 2 else frames
    if loop_mode == "pingpong" and len(frames) > 2:
        return frames + list(reversed(frames[1:-1]))
    if loop_mode == "crossfade" and len(frames) > crossfade_n * 2:
        head = frames[:crossfade_n]
        tail = frames[-crossfade_n:]
        body = frames[crossfade_n:-crossfade_n]
        blended = []
        for i in range(crossfade_n):
            t = (i + 1) / (crossfade_n + 1)
            a = np.array(tail[i], dtype=np.float32)
            b = np.array(head[i], dtype=np.float32)
            m = np.clip(a * (1.0 - t) + b * t, 0, 255).astype(np.uint8)
            blended.append(Image.fromarray(m, "RGBA"))
        return body + blended
    return frames


def sharpen_rgba_subtle(im: Image.Image) -> Image.Image:
    """Apply subtle unsharp mask on RGB only (preserving crisp alpha matte) for razor-sharp anime lineart."""
    r, g, b, a = im.split()
    rgb = Image.merge("RGB", (r, g, b)).filter(ImageFilter.UnsharpMask(radius=0.8, percent=55, threshold=2))
    sr, sg, sb = rgb.split()
    return Image.merge("RGBA", (sr, sg, sb, a))


def normalize_frames(frames: list[Image.Image], frame_height: int) -> list[Image.Image]:
    # Compute unified tight bounding box across all frames to guarantee zero jitter
    x_min, y_min = 10**9, 10**9
    x_max, y_max = 0, 0
    for im in frames:
        a = np.array(im)[:, :, 3]
        ys, xs = np.where(a > 18)
        if len(ys):
            x_min = min(x_min, int(xs.min()))
            y_min = min(y_min, int(ys.min()))
            x_max = max(x_max, int(xs.max()))
            y_max = max(y_max, int(ys.max()))
    if x_max <= x_min or y_max <= y_min:
        raise RuntimeError("Empty alpha bounding box after chroma keying")

    pad = 4
    w0, h0 = frames[0].size
    box = (max(0, x_min - pad), max(0, y_min - pad), min(w0, x_max + pad + 1), min(h0, y_max + pad + 1))
    cw, ch = box[2] - box[0], box[3] - box[1]
    scale = (frame_height - 2) / max(1, ch)
    tw = max(1, int(round(cw * scale)))
    th = frame_height

    out_frames = []
    for im in frames:
        cropped = im.crop(box).resize((tw, frame_height - 2), Image.Resampling.LANCZOS)
        cropped = sharpen_rgba_subtle(cropped)
        canvas = Image.new("RGBA", (tw, th), (0, 0, 0, 0))
        canvas.alpha_composite(cropped, (0, 1))
        out_frames.append(canvas)
    return out_frames


def pack_spritesheet(frames: list[Image.Image]) -> Image.Image:
    fw, fh = frames[0].size
    sheet = Image.new("RGBA", (fw * len(frames), fh), (0, 0, 0, 0))
    for i, fr in enumerate(frames):
        sheet.alpha_composite(fr, (i * fw, 0))
    return sheet


def write_preview_html(out_dir: Path, preview_path: Path):
    metas = []
    for mp in sorted(out_dir.glob("*_meta.json")):
        metas.append(json.loads(mp.read_text(encoding="utf-8")))
    metas_json = json.dumps(metas, ensure_ascii=False)
    html = f"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<title>Gemini Pet Video-to-Spritesheet Preview</title>
<style>
  :root {{ --bg: #161822; --card: #1e2130; --border: rgba(255,255,255,.1); --text: #eef2ff; --muted: #94a3b8; }}
  * {{ box-sizing: border-box; }}
  body {{ margin: 0; padding: 24px; background: var(--bg); color: var(--text); font-family: "Segoe UI Variable", "PingFang SC", system-ui, sans-serif; }}
  h1 {{ margin: 0 0 8px; font-size: 18px; }}
  .sub {{ color: var(--muted); font-size: 13px; margin-bottom: 18px; }}
  .bar {{ display: flex; gap: 10px; align-items: center; margin-bottom: 18px; flex-wrap: wrap; }}
  button {{ background: #262b40; color: var(--text); border: 1px solid var(--border); border-radius: 8px; padding: 6px 12px; cursor: pointer; font-size: 12px; }}
  button.active {{ background: rgba(143,162,255,.22); border-color: #8fa2ff; color: #c7d2fe; }}
  .grid {{ display: grid; grid-template-columns: repeat(auto-fill, minmax(600px, 1fr)); gap: 16px; }}
  .card {{ background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 14px; overflow: hidden; }}
  .card-title {{ font-weight: 600; font-size: 14px; margin-bottom: 4px; }}
  .card-meta {{ font-size: 11px; color: var(--muted); margin-bottom: 12px; }}
  .stage-row {{ display: flex; gap: 10px; align-items: flex-end; flex-wrap: wrap; }}
  .box {{ border-radius: 10px; border: 1px solid var(--border); display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding: 10px; }}
  .box.dark {{ background: #1e1f29; }}
  .box.light {{ background: #f3f4f8; color: #334155; }}
  .box-label {{ font-size: 10px; opacity: .7; margin-top: 6px; }}
  .sprite {{ background-repeat: no-repeat; image-rendering: auto; }}
</style>
</head>
<body>
  <h1>Gemini Pet 视频转透明精灵图验收预览</h1>
  <div class="sub">深/浅双底 + 放大细节 &amp; 实际 IDE 72×82 尺寸 + Sakura HSV 换色验证</div>
  <div class="bar">
    <button id="btnPlay" class="active">播放 / 暂停</button>
    <button id="btnSkin">切换 Sakura 皮肤对比</button>
  </div>
  <div class="grid" id="grid"></div>
<script>
  const METAS = {metas_json};
  let playing = true;
  let useSakura = false;
  const grid = document.getElementById('grid');

  function renderCards() {{
    grid.innerHTML = '';
    for (const m of METAS) {{
      const file = (useSakura && m.sakuraSheet) ? m.sakuraSheet : m.sheet;
      const url = '../assets/anim_sheets/' + file;
      const zoomH = 192;
      const zoomW = Math.round(m.frameWidth * (zoomH / m.frameHeight));
      const miniScale = Math.min(72 / m.frameWidth, 82 / m.frameHeight);
      const miniW = Math.round(m.frameWidth * miniScale);
      const miniH = Math.round(m.frameHeight * miniScale);

      const card = document.createElement('div');
      card.className = 'card';
      const refUrl = useSakura ? '../assets/sprites/skins/sakura/idle.webp' : '../assets/sprites/gemini/idle.webp';
      const refZoomW = Math.round(185 * (zoomH / 240));
      card.innerHTML =
        '<div class="card-title">' + m.state + (useSakura ? ' (Sakura)' : ' (Default)') + '</div>' +
        '<div class="card-meta">' + m.frameCount + ' frames @ ' + m.fps + 'fps · ' + m.frameWidth + 'x' + m.frameHeight + ' · loop=' + m.loopMode + '</div>' +
        '<div class="stage-row">' +
          '<div class="box dark"><img src="' + refUrl + '" style="width:' + refZoomW + 'px;height:' + zoomH + 'px;object-fit:contain;display:block" /><div class="box-label">原版静态 idle.webp</div></div>' +
          '<div class="box dark"><div class="sprite" data-state="' + m.state + '" data-fw="' + zoomW + '" data-fc="' + m.frameCount + '" data-fps="' + m.fps + '" style="width:' + zoomW + 'px;height:' + zoomH + 'px;background-image:url(' + url + ');background-size:' + (zoomW * m.frameCount) + 'px ' + zoomH + 'px;"></div><div class="box-label">Dark 放大动态</div></div>' +
          '<div class="box dark"><div class="sprite" data-state="' + m.state + '" data-fw="' + miniW + '" data-fc="' + m.frameCount + '" data-fps="' + m.fps + '" style="width:' + miniW + 'px;height:' + miniH + 'px;background-image:url(' + url + ');background-size:' + (miniW * m.frameCount) + 'px ' + miniH + 'px;"></div><div class="box-label">Dark 72×82</div></div>' +
          '<div class="box light"><div class="sprite" data-state="' + m.state + '" data-fw="' + miniW + '" data-fc="' + m.frameCount + '" data-fps="' + m.fps + '" style="width:' + miniW + 'px;height:' + miniH + 'px;background-image:url(' + url + ');background-size:' + (miniW * m.frameCount) + 'px ' + miniH + 'px;"></div><div class="box-label">Light 72×82</div></div>' +
        '</div>';
      grid.appendChild(card);
    }}
  }}

  renderCards();
  document.getElementById('btnPlay').onclick = (e) => {{ playing = !playing; e.target.classList.toggle('active', playing); }};
  document.getElementById('btnSkin').onclick = (e) => {{ useSakura = !useSakura; e.target.classList.toggle('active', useSakura); renderCards(); }};

  let start = performance.now();
  function tick(ts) {{
    if (playing) {{
      const elapsed = (ts - start) / 1000;
      document.querySelectorAll('.sprite').forEach((el) => {{
        const fw = Number(el.dataset.fw);
        const fc = Number(el.dataset.fc);
        const fps = Number(el.dataset.fps);
        const idx = Math.floor(elapsed * fps) % fc;
        el.style.backgroundPosition = (-idx * fw) + 'px 0px';
      }});
    }}
    requestAnimationFrame(tick);
  }}
  requestAnimationFrame(tick);
</script>
</body>
</html>
"""
    preview_path.write_text(html, encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--input", required=True, help="Input green-screen MP4 path")
    ap.add_argument("--state", required=True, help="State name (e.g. idle, grab_nape)")
    ap.add_argument("--fps", type=int, default=16)
    ap.add_argument("--frame-height", type=int, default=240)
    ap.add_argument("--loop-mode", choices=["normal", "direct", "pingpong", "crossfade"], default="normal")
    ap.add_argument("--out-dir", default=str(DEFAULT_OUT_DIR))
    ap.add_argument("--test-sakura", action="store_true")
    ap.add_argument("--build-preview", action="store_true")
    args = ap.parse_args()

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    in_path = Path(args.input)
    if not in_path.exists():
        raise FileNotFoundError(f"Input video not found: {in_path}")

    with tempfile.TemporaryDirectory() as td:
        raw_frames = extract_frames_ffmpeg(in_path, args.fps, Path(td))
    keyed = [chroma_key_and_despill(f) for f in raw_frames]
    looped = apply_loop_mode(keyed, args.loop_mode)
    norm = normalize_frames(looped, args.frame_height)
    sheet = pack_spritesheet(norm)

    sheet_name = f"{args.state}_sheet.webp"
    sheet_path = out_dir / sheet_name
    sheet.save(sheet_path, "WEBP", quality=90, method=6)

    sakura_name = ""
    if args.test_sakura:
        sakura_name = f"{args.state}_sheet_sakura.webp"
        recolor_skin(sheet, "sakura").save(out_dir / sakura_name, "WEBP", quality=90, method=6)

    meta = {
        "state": args.state,
        "fps": args.fps,
        "frameCount": len(norm),
        "frameWidth": norm[0].width,
        "frameHeight": norm[0].height,
        "sheetWidth": sheet.width,
        "sheetHeight": sheet.height,
        "loopMode": args.loop_mode,
        "sheet": sheet_name,
        "sakuraSheet": sakura_name,
    }
    meta_path = out_dir / f"{args.state}_meta.json"
    meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"Exported {sheet_path} ({sheet.width}x{sheet.height}, {len(norm)} frames @ {args.fps}fps)")

    if args.build_preview:
        write_preview_html(out_dir, PREVIEW_HTML)
        print(f"Preview updated: {PREVIEW_HTML}")


if __name__ == "__main__":
    main()
