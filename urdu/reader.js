// Audio player for the free Urdu chapters: marks the paragraph being read; tap a paragraph to hear it.
(() => {
  const a = document.getElementById('audio'), $ = id => document.getElementById(id);
  const ps = [...document.querySelectorAll('[data-t]')], ts = ps.map(p => +p.dataset.t);
  const play = $('play'), seek = $('seek'), clock = $('clock'), speed = $('speed');
  const ICON = { play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>', pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>' };
  const total = +a.dataset.dur, rates = [1, 1.25, 0.8];
  let cur = -1, touched = 0;
  const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const show = () => { play.innerHTML = a.paused ? ICON.play : ICON.pause; play.setAttribute('aria-label', a.paused ? 'سنیں' : 'روکیں'); };
  function tick() {
    const t = a.currentTime; seek.value = t; seek.setAttribute('aria-valuetext', mmss(t)); clock.textContent = mmss(t);
    let i = -1; while (i + 1 < ts.length && ts[i + 1] <= t + 0.15) i++;
    if (a.ended || (a.paused && t === 0)) i = -1;
    if (i === cur) return;
    if (ps[cur]) ps[cur].classList.remove('on');
    cur = i;
    if (!ps[i]) return;
    ps[i].classList.add('on');
    if (!a.paused && Date.now() - touched > 5000) ps[i].scrollIntoView({ block: ps[i].offsetHeight > innerHeight * 0.6 ? 'start' : 'center' });
  }
  seek.max = total;
  play.onclick = () => { if (a.paused) { document.body.classList.add('playing'); touched = 0; a.play().catch(() => {}); } else a.pause(); };
  $('back').onclick = () => { a.currentTime = Math.max(0, a.currentTime - 10); tick(); };
  seek.oninput = () => { touched = 0; a.currentTime = +seek.value; tick(); };
  speed.onclick = () => { rates.push(rates.shift()); a.playbackRate = rates[0]; speed.textContent = rates[0] + '×'; };
  ps.forEach((p, i) => p.addEventListener('click', () => { if (document.body.classList.contains('playing') && !String(getSelection())) { a.currentTime = ts[i]; tick(); a.play().catch(() => {}); } }));
  ['wheel', 'touchmove'].forEach(e => addEventListener(e, () => { touched = Date.now(); }, { passive: true }));
  ['play', 'pause', 'ended'].forEach(e => a.addEventListener(e, () => { show(); tick(); }));
  a.addEventListener('timeupdate', tick);
  show();
})();
