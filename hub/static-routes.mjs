import fs from 'node:fs';
import path from 'node:path';

export function resolveSafeSubpath(rootDir, relPath) {
  if (!relPath || relPath.includes('\0') || relPath.includes('\\')) return '';
  const root = path.resolve(rootDir);
  const resolved = path.resolve(root, relPath);
  const rel = path.relative(root, resolved);
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) return '';
  return resolved;
}

export function isReadableFile(p) {
  try {
    return Boolean(p) && fs.statSync(p).isFile();
  } catch {
    return false;
  }
}

const ALLOWED_MAVATARS = new Set([
  'default.mavatar', 'sakura.mavatar', 'cyber.mavatar', 'moonlight.mavatar',
  'default-grab-nape.mavatar', 'sakura-grab-nape.mavatar', 'cyber-grab-nape.mavatar', 'moonlight-grab-nape.mavatar',
]);

const CHIBI_FALLBACK_MAP = {
  'chibi/f1.webp': 'happy.webp',
  'chibi/f16.webp': 'happy.webp',
  'chibi/f2.webp': 'sleeping.webp',
  'chibi/f4.webp': 'running.webp',
  'chibi/f7.webp': 'reading.webp',
  'chibi/f8.webp': 'thinking.webp',
  'chibi/f10.webp': 'writing.webp',
  'chibi/f11.webp': 'delegating.webp',
  'chibi/f13.webp': 'searching.webp',
  'chibi/f15.webp': 'oops.webp',
  'chibi/f19.webp': 'loaf.webp',
};

function serveHtmlFile(res, filePath, missingMsg) {
  if (fs.existsSync(filePath)) {
    const rawHtml = fs.readFileSync(filePath, 'utf8');
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
    });
    res.end(rawHtml);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(missingMsg);
  }
}

/**
 * Handles public static routes (/desktop.html, /, /settings.html, /sprites/*, /mavatar/*).
 * Never injects HUB_TOKEN or secrets into any served HTML response.
 * Returns true if the request was handled.
 */
export function handleStaticRoute(req, res, urlPath, { pluginRoot, desktopHtmlPath, settingsHtmlPath }) {
  if (req.method !== 'GET') return false;

  if (urlPath.startsWith('/mavatar/')) {
    const raw = urlPath.slice('/mavatar/'.length).replace(/[^a-zA-Z0-9._-]/g, '');
    const mavatarRoot = path.join(pluginRoot, 'assets', 'mavatar');
    const fname = ALLOWED_MAVATARS.has(raw) ? raw : 'default.mavatar';
    const filePath = resolveSafeSubpath(mavatarRoot, fname);
    if (isReadableFile(filePath)) {
      res.writeHead(200, {
        'Content-Type': 'application/octet-stream',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-cache',
      });
      res.end(fs.readFileSync(filePath));
      return true;
    }
    res.writeHead(404);
    res.end('Mavatar not found');
    return true;
  }

  if (urlPath.startsWith('/sprites/')) {
    const rawRel = urlPath.slice('/sprites/'.length);
    if (!rawRel || rawRel.includes('\0') || rawRel.includes('\\') || !rawRel.toLowerCase().endsWith('.webp')) {
      res.writeHead(404);
      res.end('Sprite not found');
      return true;
    }
    const baseRoot = path.join(pluginRoot, 'assets', 'sprites');
    const skinsRoot = path.join(baseRoot, 'skins');
    const geminiRoot = path.join(baseRoot, 'gemini');
    let spritePath = '';
    if (rawRel.startsWith('skins/')) {
      const parts = rawRel.split('/');
      const skinName = parts[1] || '';
      const skinFile = parts.slice(2).join('/');
      if (/^[a-zA-Z0-9_-]+$/.test(skinName) && skinFile && !skinFile.includes('..')) {
        const skinDir = resolveSafeSubpath(skinsRoot, skinName);
        const overridePath = resolveSafeSubpath(skinsRoot, rawRel.slice('skins/'.length));
        const fallbackPath = resolveSafeSubpath(geminiRoot, skinFile);
        if (isReadableFile(overridePath)) {
          spritePath = overridePath;
        } else if (skinFile.startsWith('chibi/') && skinDir) {
          const mapped = CHIBI_FALLBACK_MAP[skinFile] || 'idle.webp';
          const skinMainCandidate = resolveSafeSubpath(skinDir, mapped);
          const skinIdleCandidate = resolveSafeSubpath(skinDir, 'idle.webp');
          if (isReadableFile(skinMainCandidate)) spritePath = skinMainCandidate;
          else if (isReadableFile(skinIdleCandidate)) spritePath = skinIdleCandidate;
          else if (isReadableFile(fallbackPath)) spritePath = fallbackPath;
        } else if (isReadableFile(fallbackPath)) {
          spritePath = fallbackPath;
        }
      }
    } else if (!rawRel.includes('..')) {
      const p = resolveSafeSubpath(geminiRoot, rawRel);
      if (isReadableFile(p)) spritePath = p;
    }
    if (spritePath) {
      res.writeHead(200, {
        'Content-Type': 'image/webp',
        'Cache-Control': 'no-cache',
      });
      res.end(fs.readFileSync(spritePath));
      return true;
    }
    res.writeHead(404);
    res.end('Sprite not found');
    return true;
  }

  if (urlPath === '/desktop.html' || urlPath === '/') {
    serveHtmlFile(res, desktopHtmlPath, 'desktop.html not built yet');
    return true;
  }

  if (urlPath === '/settings.html') {
    serveHtmlFile(res, settingsHtmlPath, 'settings.html not built yet');
    return true;
  }

  return false;
}
