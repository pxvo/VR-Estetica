(() => {
  const video = document.getElementById('vanessa-video');
  const sound = document.getElementById('vanessa-sound');
  const volume = document.getElementById('vanessa-volume');
  if (!video || !sound || !volume) return;
  video.muted = true;
  video.volume = 0.7;
  let visible = false;
  let manuallyPaused = false;
  let automaticPause = false;
  function sync() {
    if (!visible || document.hidden) {
      if (!video.paused) { automaticPause = true; video.pause(); }
    } else if (!manuallyPaused && !video.ended && video.paused) {
      video.play().catch(() => {});
    }
  }
  video.addEventListener('pause', () => {
    if (automaticPause) { automaticPause = false; return; }
    if (visible && !document.hidden && !video.ended) manuallyPaused = true;
  });
  video.addEventListener('play', () => {
    if (!visible || document.hidden) { automaticPause = true; video.pause(); }
    else manuallyPaused = false;
  });
  video.addEventListener('volumechange', () => {
    const audible = !video.muted && video.volume > 0;
    sound.textContent = audible ? 'Silenciar som' : 'Ativar som';
    sound.setAttribute('aria-pressed', String(audible));
    volume.value = video.volume;
  });
  sound.addEventListener('click', () => {
    if (video.muted || video.volume === 0) { if (video.volume === 0) video.volume = 0.7; video.muted = false; }
    else video.muted = true;
  });
  volume.addEventListener('input', () => { video.volume = Number(volume.value); video.muted = video.volume === 0; });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.6;
      sync();
    }, { threshold: [0, 0.6, 1] }).observe(video);
  } else {
    const check = () => { const r = video.getBoundingClientRect(); visible = Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) >= r.height * 0.6; sync(); };
    window.addEventListener('scroll', check, { passive: true }); window.addEventListener('resize', check); check();
  }
  document.addEventListener('visibilitychange', sync);
})();