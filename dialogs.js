// Dismiss only when both the press and release are outside the popup content.
document.querySelectorAll('dialog').forEach(dialog => {
  let pressedInside = false;
  const inside = event => {
    if (dialog.id === 'mode-viewer') return Boolean(event.target.closest('.mode-side, .mode-back'));
    const rect = dialog.getBoundingClientRect();
    return event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
  };
  dialog.addEventListener('pointerdown', event => { pressedInside = inside(event); });
  dialog.addEventListener('click', event => {
    if (!pressedInside && !inside(event)) dialog.close();
    pressedInside = false;
  });
});
