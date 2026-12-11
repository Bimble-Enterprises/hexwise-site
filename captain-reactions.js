document.querySelectorAll('[data-captain]').forEach(captain => {
  const image = captain.querySelector('img');
  const poses = [
    ['Ready!', [{ transform: 'rotate(0)' }, { transform: 'translateY(6px) rotate(10deg)', offset: .45 }, { transform: 'rotate(0)' }]],
    ['Onward!', [{ transform: 'translateY(0)' }, { transform: 'translateY(-28px) rotate(-8deg)', offset: .45 }, { transform: 'translateY(0)' }]],
    ['At your service!', [{ transform: 'rotate(0)' }, { transform: 'rotate(-18deg) scale(1.1)', offset: .4 }, { transform: 'rotate(8deg)', offset: .7 }, { transform: 'rotate(0)' }]],
    ["Let's go!", [{ transform: 'rotateY(0)' }, { transform: 'translateY(-12px) rotateY(180deg)', offset: .5 }, { transform: 'rotateY(360deg)' }]],
  ];
  let next = 0, animation, timer;
  captain.addEventListener('click', () => {
    const index = next++ % poses.length, frames = poses[index][1];
    const words = globalThis.captainLines?.[index] ?? poses[index][0]; // a page may supply its own lines
    clearTimeout(timer); animation?.cancel();
    captain.classList.add('tap-reacting'); captain.dataset.reaction = words;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && image.animate) animation = image.animate(frames, { duration: 700, easing: 'ease-in-out' });
    timer = setTimeout(() => { captain.classList.remove('tap-reacting'); delete captain.dataset.reaction; }, 1100);
  });
});
