/**
 * Main Application Logic - Limitless Strength
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Populate Centralized Config Data across DOM
  if (typeof GYM_CONFIG !== 'undefined') {
    // Phone numbers and tel: protocols
    document.querySelectorAll('[data-config="phone"]').forEach(el => {
      el.textContent = GYM_CONFIG.contact.phone;
      if (el.tagName === 'A') {
        el.href = `tel:+${GYM_CONFIG.contact.phoneRaw}`;
      }
    });

    // WhatsApp links
    document.querySelectorAll('[data-config="whatsapp"]').forEach(el => {
      if (el.tagName === 'A') {
        el.href = GYM_CONFIG.contact.whatsappLink;
      }
    });

    // Address strings & Directions link
    document.querySelectorAll('[data-config="address"]').forEach(el => {
      el.textContent = GYM_CONFIG.address.full;
    });

    document.querySelectorAll('[data-config="address-short"]').forEach(el => {
      el.textContent = `${GYM_CONFIG.address.street}, ${GYM_CONFIG.address.area}, ${GYM_CONFIG.address.city}`;
    });

    document.querySelectorAll('[data-config="directions"]').forEach(el => {
      if (el.tagName === 'A') {
        el.href = GYM_CONFIG.contact.mapsDirectionsUrl;
      }
    });

    // Operating Hours
    document.querySelectorAll('[data-config="hours-weekday"]').forEach(el => {
      el.textContent = GYM_CONFIG.hours.weekday;
    });

    document.querySelectorAll('[data-config="hours-sunday"]').forEach(el => {
      el.textContent = GYM_CONFIG.hours.sunday;
    });
  }

  // 2. Header Scroll Class & Mobile Navigation Drawer
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerBackdrop = document.querySelector('.drawer-backdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  function toggleMobileMenu() {
    mobileToggle.classList.toggle('active');
    mobileDrawer.classList.toggle('open');
    drawerBackdrop.classList.toggle('active');
    document.body.style.overflow = mobileDrawer.classList.contains('open') ? 'hidden' : '';
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', toggleMobileMenu);
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', toggleMobileMenu);
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  // 3. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    questionBtn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // 4. Scroll Reveal Animations (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  // 5. Hero Parallax Subtle Scroll Effect (respects prefers-reduced-motion)
  const heroImg = document.querySelector('.hero-bg-image');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroImg && !prefersReducedMotion) {
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY;
      if (scrollPos <= window.innerHeight) {
        heroImg.style.transform = `scale(1.05) translateY(${scrollPos * 0.2}px)`;
      }
    });
  }
});
