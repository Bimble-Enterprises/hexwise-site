(() => {
  const modes = {
    skirmish: { name: 'Skirmish', description: 'Outsmart the computer. It’s had practice. Scout the fog, take the posts and break their base.', action: 'Play a battle ↓', href: '#finish' },
    survival: { name: 'Survival', description: 'Grow attached. That’ll make this interesting. Escort convoys, light beacons and face returning rivals. Graduate cadets and enshrine heroes. Losses carry over between battles.', action: 'Explore Survival ↓', href: '#survival-details' },
    online: { name: 'Online', description: 'Ruin a friend’s plan. Whenever convenient. Send a private invite and get a nudge when your next move is ready.', action: 'Play with a friend ↗', href: 'https://hex-game-i6od.onrender.com' },
    passplay: { name: 'Pass and play', description: 'Pass the phone. Keep the grudge. The screen blacks out between turns to keep your plans hidden.', action: 'Open the game ↗', href: 'https://hex-game-i6od.onrender.com' },
  };
  const buttons = [...document.querySelectorAll('[data-mode]')];
  const action = document.getElementById('mode-action');
  const dialog = document.getElementById('mode-viewer');
  let overflow = '';
  buttons.forEach(button => button.addEventListener('click', () => {
    const mode = modes[button.dataset.mode];
    document.getElementById('mode-title').textContent = mode.name;
    document.getElementById('mode-description').textContent = mode.description;
    document.getElementById('mode-art').src = button.querySelector('img').getAttribute('src');
    action.textContent = mode.action; action.href = mode.href;
    if (mode.href.startsWith('#')) { action.removeAttribute('target'); action.removeAttribute('rel'); }
    else { action.target = '_blank'; action.rel = 'noopener'; }
    overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialog.showModal();
  }));
  document.getElementById('mode-back').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { document.documentElement.style.overflow = overflow; });
  action.addEventListener('click', () => {
    dialog.close();
  });
})();
