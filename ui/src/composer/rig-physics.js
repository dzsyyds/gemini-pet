import {
  NAPE_MOTION_CONFIG,
  createNapePendulumSolver,
  computeShadowForLift,
} from '../shared/motion-physics.js';

const POKE_LINES = [
  '喵！？干嘛突然戳我呀～',
  '（耳朵抖了抖）在待命呢喵✦',
  '要摸头请双击，要换地方就拎起我拖走喵～',
  '♪ 尾巴借你捏一秒，不许拽太用力！',
  '主人写代码的时候记得多喝水喵💧',
];

export function createRigPhysics({
  dock,
  mainEl,
  mainImgEl,
  liveRigEl,
  shadowEl,
  rigEl,
  rigTailEl,
  rigLegLEl,
  rigLegREl,
  rigBodyEl,
  toastEl,
  toastTxtEl,
  fxEl,
  sprites,
  getState,
  isAlive,
  getCustomRight,
  setCustomRight,
  getCustomLift,
  setCustomLift,
  getManualPose,
  setManualPose,
  getFlipLeft,
  setFlipLeft,
  setWalkingDir,
  getCurrentAnchor,
  setLastActivityAt,
  getLastMainFile,
  setLastMainFile,
  getQuotaInfo,
  render,
  setTempReaction,
  triggerHeadpat,
  onLandBounce,
  onSound,
  onInteraction,
  onAmbientPoke,
  onPokeEffect,
  onDragMotion,
  isAiActive,
}) {
  let dragging = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartRight = 54;
  let dragStartLift = 0;
  let dragDx = 0;
  let dragDy = 0;
  let currentLiftPx = 0;
  let dragStartedAt = 0;
  let lastDragX = 0;
  let lastDragMoveTs = 0;
  let lastDragVx = 0;
  let instantVxPxPerSec = 0;
  let lastFrameTs = 0;
  let dragTiltDeg = 0;
  let shakeScore = 0;
  const pendulum = createNapePendulumSolver();
  let lastDragPoseKey = '';
  let dragMaxR = 440;
  let dragRafId = 0;
  let dropTimer = null;
  let clickTimer = null;
  let pokeIdx = 0;
  let lastRigSkin = '';

  function getActiveSkin() {
    const sk = getState()?.settings?.skin;
    return (sk && sk !== 'default') ? sk : 'default';
  }

  function hasFullRigForSkin(sk) {
    // Stopgap: legacy 5-layer rig-* sprites belong to Style B; use Style A dangle-1/2 until Style A rig is generated.
    void sk;
    return false;
  }

  function resolveSprite(file) {
    const sk = getActiveSkin();
    if (sk !== 'default') {
      const p = 'skins/' + sk + '/';
      return sprites[p + file] || sprites[p + 'float.webp'] || sprites[p + 'idle.webp'] || sprites[file] || sprites['idle.webp'] || '';
    }
    return sprites[file] || sprites['idle.webp'] || '';
  }

  function syncRigSkin(force) {
    const sk = getActiveSkin();
    if (!force && sk === lastRigSkin) return;
    lastRigSkin = sk;
    lastDragPoseKey = '';
    rigTailEl.src = resolveSprite('rig-tail.webp');
    rigLegLEl.src = resolveSprite('rig-leg-l.webp');
    rigLegREl.src = resolveSprite('rig-leg-r.webp');
    rigBodyEl.src = resolveSprite('rig-body.webp');
  }

  syncRigSkin(true);

  function hasSpriteForSkin(file) {
    const sk = getActiveSkin();
    if (sk !== 'default') {
      return Boolean(sprites['skins/' + sk + '/' + file]);
    }
    return Boolean(sprites[file]);
  }

  function resolveNapeDragFile() {
    if (hasSpriteForSkin('grab-nape-squint.webp')) return 'grab-nape-squint.webp';
    return 'dangle-1.webp';
  }

  function computeDragPose() {
    if (shakeScore >= 9) {
      return { key: 'redhot', file: 'redhot.webp', toast: '哈——！（炸毛）别再甩我啦要挠你喵！！', fx: '💢', isGrab: false };
    }
    if (shakeScore >= 5) {
      return { key: 'dizzy', file: 'dizzy.webp', toast: '喵呜呜…天旋地转成螺旋星云了 >_<', fx: '💫', isGrab: false };
    }
    return {
      key: 'grab_nape',
      file: resolveNapeDragFile(),
      toast: '呜哇哇别拎人家后颈皮嘛 >_<',
      fx: '💦',
      isGrab: true,
    };
  }

  function applyDragTransformFrame(ts) {
    dragRafId = 0;
    if (!isAlive() || !dragging || !dragMoved) return;
    syncRigSkin(false);

    const frameTs = typeof ts === 'number' ? ts : performance.now();
    const dtSec = lastFrameTs ? Math.min(0.05, Math.max(0.001, (frameTs - lastFrameTs) / 1000)) : 1 / 60;
    lastFrameTs = frameTs;

    const p = pendulum.step(dtSec, {
      vxPxPerSec: instantVxPxPerSec,
      holding: true,
      timeSec: frameTs / 1000,
    });
    dragTiltDeg = p.angleDeg;
    try { onDragMotion?.({ vx: instantVxPxPerSec, angleDeg: p.angleDeg }); } catch {}
    instantVxPxPerSec *= 0.72;
    if (Math.abs(instantVxPxPerSec) < 4) instantVxPxPerSec = 0;

    const next = computeDragPose();
    const activeSkin = getActiveSkin();
    const dragFile = next.file;

    dock.style.transform = 'translate3d(' + dragDx.toFixed(1) + 'px,' + dragDy.toFixed(1) + 'px,0)';
    mainEl.style.transformOrigin = NAPE_MOTION_CONFIG.napeOrigin;
    mainEl.style.transform =
      'rotate(' + p.angleDeg.toFixed(2) + 'deg) scale(' + p.scaleX.toFixed(3) + ',' + p.scaleY.toFixed(3) + ')';

    // Keep ground shadow anchored below the lifted pet, shrinking & softening with lift height
    const liftForShadow = Math.max(8, currentLiftPx);
    const sh = computeShadowForLift(liftForShadow, 160);
    shadowEl.style.display = '';
    shadowEl.style.transform =
      'translate3d(0,' + Math.min(92, liftForShadow).toFixed(1) + 'px,0) rotate(' + (-p.angleDeg).toFixed(2) + 'deg) scale(' + sh.scale + ')';
    shadowEl.style.opacity = String(sh.opacity);
    if (rigEl.style.display !== 'none') rigEl.style.display = 'none';
    if (mainImgEl.style.display !== '') mainImgEl.style.display = '';
    mainImgEl.style.transform = getFlipLeft() ? 'scaleX(-1)' : '';

    const poseCacheKey = activeSkin + ':' + next.key;
    if (poseCacheKey !== lastDragPoseKey) {
      lastDragPoseKey = poseCacheKey;
      const nextSrc = resolveSprite(dragFile);
      if (nextSrc) {
        setLastMainFile(activeSkin + ':' + dragFile);
        mainImgEl.src = nextSrc;
      }
      render(true);
      toastEl.style.display = '';
      toastEl.setAttribute('data-mood', (next.key === 'redhot' || next.key === 'dizzy') ? 'warn' : 'soft');
      toastTxtEl.textContent = next.toast;
      if (next.fx) {
        fxEl.style.display = '';
        fxEl.textContent = next.fx;
      } else {
        fxEl.style.display = 'none';
      }
    }
    if (dragging && dragMoved) {
      dragRafId = requestAnimationFrame(applyDragTransformFrame);
    }
  }

  function scheduleDragRaf() {
    if (!dragRafId && dragging && dragMoved) {
      dragRafId = requestAnimationFrame(applyDragTransformFrame);
    }
  }

  const startDrag = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    if (dropTimer) { clearTimeout(dropTimer); dropTimer = null; }
    dock.style.transition = '';
    dock.style.transform = '';
    dragging = true;
    dragMoved = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragDx = 0;
    dragDy = 0;
    currentLiftPx = 0;
    lastDragX = e.clientX;
    lastDragMoveTs = performance.now();
    lastDragVx = 0;
    instantVxPxPerSec = 0;
    lastFrameTs = 0;
    dragTiltDeg = 0;
    pendulum.reset();
    try { onDragMotion?.({ vx: 0, angleDeg: 0 }); } catch {}
    shakeScore = 0;
    dragStartRight = getCustomRight();
    dragStartLift = getCustomLift();
    dragMaxR = Math.max(20, (getCurrentAnchor()?.clientWidth || 520) - 84);
    dragStartedAt = Date.now();
    setLastActivityAt(dragStartedAt);
    setWalkingDir(0);
  };

  const onMove = (e) => {
    if (!dragging) return;
    if ((e.buttons & 1) === 0) {
      onUp(e);
      return;
    }
    const rawDx = e.clientX - dragStartX;
    const rawDy = e.clientY - dragStartY;
    if (!dragMoved && Math.hypot(rawDx, rawDy) > 5) {
      dragMoved = true;
      if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; }
      dock.classList.add('gp-no-trans');
      lastDragPoseKey = '';
      mainEl.className = 'gp-main gp-dragged';
      mainEl.style.transformOrigin = NAPE_MOTION_CONFIG.napeOrigin;
      if (liveRigEl) liveRigEl.style.display = 'none';
      if (mainImgEl.style.display !== '') mainImgEl.style.display = '';
      lastFrameTs = performance.now();
      try { onSound?.('BOING'); } catch {}
      try { onInteraction?.('drag'); } catch {}
    }
    if (!dragMoved) return;

    const clampedRight = Math.max(4, Math.min(dragMaxR, dragStartRight - rawDx));
    const clampedLift = Math.max(-16, Math.min(260, dragStartLift - rawDy));
    dragDx = dragStartRight - clampedRight;
    dragDy = -(clampedLift - dragStartLift);
    currentLiftPx = clampedLift;

    const nowPerf = performance.now();
    const dtMoveSec = Math.max(0.008, (nowPerf - lastDragMoveTs) / 1000);
    lastDragMoveTs = nowPerf;
    const vx = e.clientX - lastDragX;
    lastDragX = e.clientX;
    if (Math.abs(vx) > 7 && Math.abs(lastDragVx) > 7 && (vx > 0) !== (lastDragVx > 0)) {
      shakeScore = Math.min(14, shakeScore + 2);
    } else if (Math.abs(vx) < 2) {
      shakeScore = Math.max(0, shakeScore - 0.15);
    }
    if (Math.abs(vx) > 2) {
      lastDragVx = vx;
      setFlipLeft(vx < -3);
    }
    const rawVxPerSec = Math.max(-1800, Math.min(1800, vx / dtMoveSec));
    instantVxPxPerSec = instantVxPxPerSec * 0.45 + rawVxPerSec * 0.55;
    scheduleDragRaf();
  };

  const onUp = (e) => {
    if (!dragging) return;
    if (dragRafId) { cancelAnimationFrame(dragRafId); dragRafId = 0; }
    const moved = dragMoved || (e && typeof e.clientX === 'number' && Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY) >= 5);
    const maxR = Math.max(20, (getCurrentAnchor()?.clientWidth || 520) - 84);
    const landedRight = Math.max(4, Math.min(maxR, dragStartRight - dragDx));
    const releasedLift = Math.max(-16, Math.min(260, dragStartLift - dragDy));

    dragging = false;
    dragMoved = false;
    lastDragPoseKey = '';
    dragTiltDeg = 0;
    instantVxPxPerSec = 0;
    currentLiftPx = 0;
    lastFrameTs = 0;
    pendulum.reset();
    try { onDragMotion?.({ vx: 0, angleDeg: 0 }); } catch {}
    mainEl.style.transform = '';
    mainEl.style.transformOrigin = '';
    mainEl.classList.remove('gp-dragged');
    shadowEl.style.transform = '';
    shadowEl.style.opacity = '';
    shadowEl.style.display = '';
    fxEl.style.display = 'none';
    fxEl.textContent = '';

    if (!moved) {
      dock.classList.remove('gp-no-trans');
      if (clickTimer) clearTimeout(clickTimer);
      clickTimer = setTimeout(() => {
        clickTimer = null;
        if (typeof isAiActive === 'function' && isAiActive()) return;
        const st = getState();
        if (st?.chatOnline && st?.settings?.ambientAiEnabled !== false && typeof onAmbientPoke === 'function') {
          setTempReaction('happy', '喵呜~突然戳人家干嘛呀 >///<', 6500, '💭');
          try { onPokeEffect?.('poke'); } catch {}
          try { onSound?.('CHIME'); } catch {}
          try { onInteraction?.('poke'); } catch {}
          try { onAmbientPoke('poke'); } catch {}
          return;
        }
        const quotaInfo = getQuotaInfo();
        const mode = pokeIdx % 5;
        pokeIdx++;
        if (mode === 0) {
          setTempReaction('drink', '吨吨吨～冰奶茶充能喵💧', 3200, '💧');
        } else if (mode === 1) {
          setTempReaction('stretch', '伸——个——大——懒——腰——✦', 3000, '✦');
        } else if (mode === 2 && (quotaInfo || st?.main?.turnTokenReport)) {
          const msg = st?.main?.turnTokenReport
            ? (st.main.turnTokenReport + (quotaInfo ? ' | ' + quotaInfo.summaryText : ''))
            : ('🔋 ' + quotaInfo.summaryText);
          setTempReaction(quotaInfo?.isLow ? 'tired' : 'happy', msg, 4000, '📊');
          try { onPokeEffect?.('poke'); } catch {}
        } else if (mode === 3) {
          setTempReaction('puffed', '哼！别老戳人家脸颊嘛要鼓包了喵(｡•ˇ‸ˇ•｡)', 2800, '💢');
          try { onPokeEffect?.('poke'); } catch {}
        } else {
          const line = POKE_LINES[Math.floor(Math.random() * POKE_LINES.length)];
          setTempReaction('surprised', line, 2800, '✦');
          try { onPokeEffect?.('poke'); } catch {}
        }
        try { onSound?.('CHIME'); } catch {}
        try { onInteraction?.('poke'); } catch {}
      }, 230);
      return;
    }

    setCustomRight(landedRight);
    setCustomLift(0);
    dragDx = 0;
    dragDy = 0;

    try {
      if (shakeScore >= 8) {
        try { onSound?.('ANGRY'); } catch {}
        try { onInteraction?.('shake_redhot'); } catch {}
        setTempReaction('redhot', '哈——！（炸毛）快双击摸头才消气喵！！', 6000, '💢');
      } else if (shakeScore >= 5) {
        try { onSound?.('ANGRY'); } catch {}
        try { onInteraction?.('shake_dizzy'); } catch {}
        setTempReaction('dizzy', '晕乎乎的…双击摸头帮我醒醒神喵 >_<', 4800, '💫');
      } else {
        render(true);
      }
    } catch (err) {
      try { console.error('[gemini-pet] rig-physics onUp render failed:', err); } catch {}
      const fallbackSrc = resolveSprite('idle.webp');
      if (fallbackSrc) mainImgEl.src = fallbackSrc;
      dock.classList.remove('gp-no-trans');
      dock.style.transform = '';
      dock.style.transition = '';
    }

    if (releasedLift !== 0) {
      const dropMs = Math.round(Math.min(440, Math.max(170, 140 + Math.abs(releasedLift) * 1.3)));
      dock.classList.add('gp-no-trans');
      dock.style.transform = 'translate3d(0px,' + (-releasedLift).toFixed(1) + 'px,0)';
      void dock.offsetHeight;
      dock.classList.remove('gp-no-trans');
      dock.style.transition = 'transform ' + dropMs + 'ms cubic-bezier(0.32, 0, 0.84, 0.48)';
      dock.style.transform = 'translate3d(0px,0px,0)';
      if (dropTimer) clearTimeout(dropTimer);
      dropTimer = setTimeout(() => {
        dropTimer = null;
        dock.style.transition = '';
        dock.style.transform = '';
        onLandBounce(420);
      }, dropMs);
    } else {
      dock.classList.remove('gp-no-trans');
      dock.style.transform = '';
      onLandBounce(380);
    }
  };

  mainEl.addEventListener('mousedown', startDrag);
  mainEl.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const nextPose = getManualPose() === 'loaf' ? '' : 'loaf';
    setManualPose(nextPose);
    setCustomLift(0);
    setLastActivityAt(Date.now());
    try { onInteraction?.(nextPose === 'loaf' ? 'loaf' : 'stand'); } catch {}
    setTempReaction(
      nextPose === 'loaf' ? 'loaf' : 'happy',
      nextPose === 'loaf' ? '趴在输入框边上歇会儿喵～' : '站起来伸展一下喵✦',
      1800,
      '✦'
    );
  });
  mainEl.addEventListener('dblclick', (e) => {
    e.stopPropagation();
    if (clickTimer) { clearTimeout(clickTimer); clickTimer = null; }
    if (dragging || dragMoved) return;
    triggerHeadpat();
  });

  const onVisibilityChange = () => {
    if (document.hidden && dragging) onUp();
  };

  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onUp);
  window.addEventListener('pointercancel', onUp);
  window.addEventListener('blur', onUp);
  document.addEventListener('visibilitychange', onVisibilityChange);

  return {
    getActiveSkin,
    resolveSprite,
    syncRigSkin,
    isDragging: () => dragging,
    isDragMoved: () => dragMoved,
    getDragTiltDeg: () => dragTiltDeg,
    getShakeScore: () => shakeScore,
    setShakeScore: (v) => { shakeScore = v; },
    cleanup() {
      try { if (dragRafId) cancelAnimationFrame(dragRafId); dragRafId = 0; } catch {}
      try { if (clickTimer) clearTimeout(clickTimer); } catch {}
      try { if (dropTimer) clearTimeout(dropTimer); } catch {}
      try { window.removeEventListener('mousemove', onMove); } catch {}
      try { window.removeEventListener('mouseup', onUp); } catch {}
      try { window.removeEventListener('pointercancel', onUp); } catch {}
      try { window.removeEventListener('blur', onUp); } catch {}
      try { document.removeEventListener('visibilitychange', onVisibilityChange); } catch {}
    },
  };
}
