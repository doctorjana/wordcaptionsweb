(() => {
  const container = document.getElementById('comparison');
  const beforeLayer = document.getElementById('comparison-before');
  const divider = document.getElementById('comparison-divider');
  if (!container || !beforeLayer || !divider) return;

  let dragging = false;

  const setSplit = (clientX) => {
    const rect = container.getBoundingClientRect();
    const pct = Math.min(98, Math.max(2, ((clientX - rect.left) / rect.width) * 100));
    beforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    divider.style.left = `${pct}%`;
  };

  container.addEventListener('pointerdown', (e) => {
    dragging = true;
    container.setPointerCapture(e.pointerId);
    setSplit(e.clientX);
  });

  container.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    setSplit(e.clientX);
  });

  const stopDrag = () => {
    dragging = false;
  };

  container.addEventListener('pointerup', stopDrag);
  container.addEventListener('pointercancel', stopDrag);
})();
