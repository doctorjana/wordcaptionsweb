// CutoutFlow Interactive Slider and Page Logic

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('comparisonSlider');
  const handle = document.getElementById('sliderHandle');

  if (container && handle) {
    let isDragging = false;
    let introTimer = null;

    function updateSlider(clientX) {
      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
      container.style.setProperty('--slider-pos', `${percent}%`);
      handle.style.left = `${percent}%`;
    }

    function setPosition(percent) {
      percent = Math.max(0, Math.min(100, percent));
      container.style.setProperty('--slider-pos', `${percent}%`);
      handle.style.left = `${percent}%`;
    }

    function onPointerDown(e) {
      isDragging = true;
      if (introTimer) {
        clearInterval(introTimer);
        introTimer = null;
      }
      try {
        container.setPointerCapture(e.pointerId);
      } catch (_) {}
      updateSlider(e.clientX);
    }

    function onPointerMove(e) {
      if (!isDragging) return;
      updateSlider(e.clientX);
    }

    function onPointerUp(e) {
      if (!isDragging) return;
      isDragging = false;
      try {
        container.releasePointerCapture(e.pointerId);
      } catch (_) {}
    }

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);

    // Subtle initial bouncing animation to indicate interactivity
    let step = 0;
    introTimer = setInterval(() => {
      step++;
      const offset = Math.sin(step * 0.12) * 8;
      setPosition(50 + offset);
      if (step > 30) {
        clearInterval(introTimer);
        introTimer = null;
        setPosition(50);
      }
    }, 30);
  }

  // Navbar glassmorphism scroll effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        navbar.style.background = 'rgba(9, 10, 16, 0.9)';
        navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.12)';
      } else {
        navbar.style.background = 'rgba(9, 10, 16, 0.75)';
        navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.08)';
      }
    });
  }
});
