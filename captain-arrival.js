(() => {
  const token = document.getElementById('token');
  const track = document.getElementById('track');
  const phone = document.getElementById('game-slot');
  const device = document.getElementById('demo-phone');
  const menu = document.getElementById('phone-menu');
  const actor = document.getElementById('phone-captain');
  const marker = document.getElementById('trail-end');
  const hint = document.getElementById('trail-end-hint');
  const play = document.getElementById('play-btn');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || !token.animate;
  let state = 'trail', powered = false, playing = false, queued = false, version = 0, animation, sprite;
  const screenPosition = () => {
    const rect = phone.getBoundingClientRect(), width = Math.min(110, Math.max(64, rect.width * .3));
    return { left: rect.left + (rect.width - width) / 2, top: rect.top + rect.height * .62, width };
  };
  function cancelFlight() { animation?.cancel(); sprite?.remove(); animation = sprite = undefined; }
  function powerOn() {
    if (powered) return;
    powered = true;
    document.getElementById('phone-wait').hidden = true;
    menu.inert = false; menu.classList.add('is-ready');
    marker.disabled = false; hint.hidden = false;
    if (!reduced) { device.classList.add('powering'); setTimeout(() => device.classList.remove('powering'), 650); }
  }
  function makeSprite(origin) {
    sprite = document.createElement('img');
    sprite.src = 'assets/captain.webp'; sprite.alt = ''; sprite.className = 'captain-arrival'; sprite.width = origin.width || 64;
    document.body.append(sprite);
  }
  async function jump(from, to, stamp, duration) {
    const x0 = from.left + scrollX, y0 = from.top + scrollY, x1 = to.left + scrollX, y1 = to.top + scrollY;
    animation = sprite.animate([
      { transform: `translate(${x0}px, ${y0}px) scale(${from.width / sprite.width})` },
      { transform: `translate(${(x0 + x1) / 2}px, ${Math.min(y0, y1) - 90}px) rotate(-14deg) scale(${Math.max(from.width, to.width) / sprite.width * 1.1})`, offset: .5 },
      { transform: `translate(${x1}px, ${y1}px) scale(${to.width / sprite.width})` },
    ], { duration, easing: 'ease-in-out', fill: 'forwards' });
    try { await animation.finished; } catch { return false; }
    return stamp === version;
  }
  async function enter(origin = token.querySelector('img').getBoundingClientRect()) {
    const stamp = ++version; cancelFlight(); state = 'entering';
    token.style.visibility = 'hidden'; token.inert = true; actor.hidden = true;
    if (!reduced) {
      makeSprite(origin);
      if (!powered) {
        const bezel = device.getBoundingClientRect();
        const landing = { left: bezel.left + (bezel.width - origin.width) / 2, top: bezel.top - origin.width * .9, width: origin.width };
        if (!await jump(origin, landing, stamp, 650)) return;
        powerOn(); origin = landing;
      }
      if (!await jump(origin, screenPosition(), stamp, 500)) return;
      cancelFlight();
    }
    powerOn(); state = 'screen'; actor.hidden = playing; schedule();
  }
  async function leave(origin = screenPosition()) {
    const stamp = ++version; cancelFlight(); state = 'leaving'; actor.hidden = true;
    if (!reduced) {
      makeSprite(origin);
      if (!await jump(origin, token.querySelector('img').getBoundingClientRect(), stamp, 650)) return;
      cancelFlight();
    }
    token.style.visibility = 'visible'; token.inert = false; state = 'trail'; schedule();
  }
  function check() {
    queued = false;
    const destination = phone.getBoundingClientRect(), route = track.getBoundingClientRect();
    const center = destination.top + destination.height * .5;
    track.style.setProperty('--trail-end', `${Math.max(0, route.bottom - center)}px`);
    track.style.setProperty('--trail-end-y', `${center - route.top}px`);
    marker.hidden = false;
    if (!token.classList.contains('landed')) return;
    const near = center <= innerHeight * .85 && destination.bottom > 0;
    const above = center > innerHeight * 1.03;
    if ((state === 'trail' || state === 'leaving') && near) enter(sprite?.getBoundingClientRect());
    else if ((state === 'screen' || state === 'entering') && above) leave(sprite?.getBoundingClientRect());
  }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(check); } }
  marker.addEventListener('click', () => {
    play.focus({ preventScroll: true });
    phone.scrollIntoView({ block: 'center', behavior: reduced ? 'instant' : 'smooth' });
  });
  play.addEventListener('click', () => {
    playing = true; actor.hidden = true; hint.hidden = true; marker.disabled = true;
    if (state === 'entering') { ++version; cancelFlight(); state = 'screen'; }
  });
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  new MutationObserver(schedule).observe(token, { attributes: true, attributeFilter: ['class'] });
  schedule();
})();
