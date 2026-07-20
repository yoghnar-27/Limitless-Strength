/**
 * Scroll-Triggered Counter Animation Module
 */
function initCounterAnimation() {
  const counterElements = document.querySelectorAll('[data-counter-target]');
  if (!counterElements.length) return;

  const observerOptions = {
    root: null,
    threshold: 0.3
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetValue = parseFloat(target.getAttribute('data-counter-target')) || 0;
        const suffix = target.getAttribute('data-counter-suffix') || '';
        const isDecimal = target.getAttribute('data-counter-decimal') === 'true';

        const duration = 1800; // ms
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easedProgress = progress * (2 - progress);

          if (isDecimal) {
            const currentVal = (easedProgress * targetValue).toFixed(1);
            target.textContent = `${currentVal}${suffix}`;
          } else {
            const currentVal = Math.floor(easedProgress * targetValue);
            target.textContent = `${currentVal}${suffix}`;
          }

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            if (isDecimal) {
              target.textContent = `${targetValue.toFixed(1)}${suffix}`;
            } else {
              target.textContent = `${targetValue}${suffix}`;
            }
          }
        }

        requestAnimationFrame(updateCounter);
        obs.unobserve(target);
      }
    });
  }, observerOptions);

  counterElements.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', initCounterAnimation);
