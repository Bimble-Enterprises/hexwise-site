// Abilities follow src/ui/unitInfo.ts and src/engine/config.ts.
// Card samples follow src/campaign/run.ts and config/crossing.ts.
(() => {
  const units = [
    { name: 'Captain', art: 'captain', ability: 'Promoted Rally', text: 'Once promoted, a unit spawned near your Captain may act immediately, once per turn.', stats: '4 HP · 3 damage · moves 2' },
    { name: 'Sniper', art: 'sniper', ability: 'Recon · Light Rounds', text: 'On spawn, reveal an area anywhere on the map until your next turn. Long-range shots deal reduced damage to bases.', stats: '1 HP · range 3 · sees 3' },
    { name: 'Warden', art: 'warden', ability: 'Bulwark · Bulwark Aura', text: 'On spawn, adjacent allies cannot be attacked until your next turn. Its aura reduces the next hit on an adjacent ally by 1, then refreshes on your next turn.', stats: '3 HP · 1 damage · moves 1' },
    { name: 'Runner', art: 'runner', ability: 'Sprint · No Retreat', text: 'On spawn, advance 1 hex toward the enemy base for free. A Runner cannot retreat from that base, and striking it uses the Runner up.', stats: '1 HP · moves 3 · sees 3' },
    { name: 'Medic', art: 'medic', ability: 'Field Care', text: 'On spawn, heal adjacent allies to full. At the start of each of your turns, heal adjacent allies by 1 HP.', stats: '2 HP · moves 2 · no attack damage' },
    { name: 'Bruiser', art: 'bruiser-p2', ability: 'Shockwave · Unshakeable', text: 'On spawn, push adjacent enemies back 1 hex, or deal 1 damage if blocked. The Bruiser never takes counter-attack damage.', stats: '3 HP · 3 damage · moves 1' },
  ];
  const cards = [
    { id: 'flare', name: 'Flare', cost: 0, symbol: '☀', text: 'Reveal a 1-hex radius until your next turn.' },
    { id: 'march', name: 'March', cost: 1, symbol: '⇉', text: 'A unit that moved can move again before attacking.' },
    { id: 'fortify', name: 'Fortify', cost: 1, symbol: '⬡', text: 'Fortify a unit until your next turn. It takes 1 less damage.' },
    { id: 'mend', name: 'Mend', cost: 1, symbol: '✚', text: 'Heal a unit 2 HP.' },
  ];
  const retro = document.body?.classList.contains('retro-cards');
  const quips = { flare: 'Nothing to hide. Anymore.', march: 'Just one more step.', fortify: 'Absolutely not today.', mend: 'Walk it off. But better.' };
  const cardMarkup = item => retro
    ? `<div class="sample-card" data-order="${item.id}"><small class="order-kicker">Hexwise · Field orders</small><div class="order-head"><h3>${item.name}</h3><span class="order-cost" aria-label="Costs ${item.cost} ${item.cost === 1 ? 'Order' : 'Orders'}">${item.cost}</span></div><img class="actual-card-art" src="assets/modes-perks-v1/order-${item.id}.webp" alt=""><div class="order-quip">${quips[item.id]}</div><p>${item.text}</p><small class="order-footer">${item.cost} ${item.cost === 1 ? 'Order' : 'Orders'} · Collect in Survival</small></div>`
    : `<div class="sample-card"><small>Survival · ${item.cost} ${item.cost === 1 ? 'Order' : 'Orders'}</small><img class="actual-card-art" src="assets/cards/${item.id}.webp" alt=""><h3>${item.name}</h3><p>${item.text}</p><small>Order card</small></div>`;
  document.getElementById('survival-samples').innerHTML = cards.slice(1).map(cardMarkup).join('');
  const dialog = document.getElementById('box-viewer');
  const rail = document.getElementById('box-viewer-rail');
  const title = document.getElementById('box-viewer-title');
  const count = document.getElementById('box-viewer-count');
  const prev = document.getElementById('box-viewer-prev');
  const next = document.getElementById('box-viewer-next');
  const hand = document.getElementById('card-hand-view');
  const controls = document.querySelector('.box-viewer-controls');
  document.getElementById('card-fan').innerHTML = cards.map((card, i) => cardMarkup(card).replace('class="sample-card"', `class="sample-card" style="--angle:${(i - 1.5) * 13}deg;--offset:${(i - 1.5) * 21}%"`)).join('');
  let index = 0, total = 0, overflow = '';
  function update() {
    count.textContent = `${index + 1} of ${total}`;
    prev.disabled = index === 0;
    next.disabled = index === total - 1;
    [...rail.children].forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== index)));
  }
  function move(to) {
    index = Math.max(0, Math.min(total - 1, to));
    rail.scrollTo({ left: index * rail.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    update();
  }
  function open(kind, selected = 0) {
    const isUnit = kind === 'unit', items = isUnit ? units : cards;
    title.textContent = isUnit ? 'Meet your squad' : 'Cards in Survival';
    hand.hidden = isUnit; rail.hidden = !isUnit; controls.hidden = !isUnit;
    rail.innerHTML = isUnit ? items.map(item => `<article class="box-viewer-slide" aria-label="${item.name}"><div class="box-viewer-standee"><img src="assets/${item.art}.webp" alt="${item.name} standee" width="256" height="256"></div><h3>${item.name}</h3><p><b>${item.ability}</b></p><p>${item.text}</p><p>${item.stats}</p></article>`).join('') : '';
    index = selected; total = items.length;
    overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialog.showModal();
    rail.scrollTo({ left: index * rail.clientWidth, behavior: 'instant' });
    update();
  }
  document.querySelectorAll('[data-box-unit]').forEach(button => button.addEventListener('click', () => open('unit', Number(button.dataset.boxUnit))));
  document.querySelectorAll('[data-box-cards]').forEach(button => button.addEventListener('click', () => open('cards')));
  document.getElementById('box-viewer-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { document.documentElement.style.overflow = overflow; });
  prev.addEventListener('click', () => move(index - 1));
  next.addEventListener('click', () => move(index + 1));
  rail.addEventListener('scroll', () => {
    if (rail.hidden || !rail.clientWidth) return;
    index = Math.max(0, Math.min(total - 1, Math.round(rail.scrollLeft / rail.clientWidth)));
    update();
  }, { passive: true });
  dialog.addEventListener('keydown', event => {
    if (rail.hidden) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault(); move(index + (event.key === 'ArrowRight' ? 1 : -1));
  });
  addEventListener('resize', () => { if (dialog.open) rail.scrollTo({ left: index * rail.clientWidth, behavior: 'instant' }); });
})();
