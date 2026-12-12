// Tap a reel to play or pause it; only one plays at a time.
document.addEventListener('click', e => {
  const ph = e.target.closest('.reel .ph'), v = ph && ph.querySelector('video');
  if (v) {
    document.querySelectorAll('video').forEach(o => o !== v && o.pause());
    v.paused ? v.play() : v.pause();
  }
  const f = e.target.closest('.filters button');
  if (f) {
    document.querySelectorAll('.filters button').forEach(b => b.setAttribute('aria-pressed', b === f));
    document.querySelectorAll('[data-cat]').forEach(r => r.hidden = f.dataset.f !== 'all' && !r.dataset.cat.split(' ').includes(f.dataset.f));
  }
});
for (const ev of ['play', 'pause'])
  document.addEventListener(ev, e => e.target.closest('.reel')?.classList.toggle('playing', ev === 'play'), true);
