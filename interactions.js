// Lightweight motion enhancements. All hover/touch effects are decorative and respect reduced-motion preferences.
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const revealTargets = document.querySelectorAll('.section-label, .intro-grid, .section-heading, .project-card, .service-row, .services-foot, .about-image, .about-copy, .event-card, .testimonial-inner, .newsletter-section > div, .newsletter-form, .contact-copy, .contact-form');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach((element, index) => {
      element.classList.add('reveal-pending');
      element.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
      revealObserver.observe(element);
    });
  }

  // Image cards gently follow pointer position; motion is disabled for touch devices.
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHover) {
    document.addEventListener('pointermove', event => {
      const card = event.target.closest('.project-card');
      document.querySelectorAll('.project-card.is-pointed').forEach(item => {
        if (item !== card) { item.classList.remove('is-pointed'); item.style.removeProperty('--pointer-x'); item.style.removeProperty('--pointer-y'); }
      });
      if (!card) return;
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      card.classList.add('is-pointed');
      card.style.setProperty('--pointer-x', `${(x - .5) * 5}deg`);
      card.style.setProperty('--pointer-y', `${(.5 - y) * 5}deg`);
    }, { passive: true });
    document.addEventListener('pointerout', event => {
      if (!event.relatedTarget || !event.relatedTarget.closest('.project-card')) {
        document.querySelectorAll('.project-card.is-pointed').forEach(card => {
          card.classList.remove('is-pointed');
          card.style.removeProperty('--pointer-x');
          card.style.removeProperty('--pointer-y');
        });
      }
    });
  }
})();
