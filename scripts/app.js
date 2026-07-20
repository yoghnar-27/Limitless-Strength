/**
 * Main Application Logic - Limitless Strength Multi-Branch Website
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Dual-Branch Location Switcher Functionality
  function switchBranch(branchKey) {
    if (typeof GYM_CONFIG === 'undefined' || !GYM_CONFIG.branches || !GYM_CONFIG.branches[branchKey]) return;
    const branch = GYM_CONFIG.branches[branchKey];

    // Update Tab Buttons
    document.querySelectorAll('.branch-tab-btn').forEach(btn => {
      if (btn.getAttribute('data-branch') === branchKey) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Update Address Text
    const addressEl = document.getElementById('branch-address-text');
    if (addressEl) addressEl.textContent = branch.fullAddress;

    const shortAddressEl = document.getElementById('branch-address-short');
    if (shortAddressEl) shortAddressEl.textContent = branch.shortAddress;

    const nameEl = document.getElementById('branch-name-text');
    if (nameEl) nameEl.textContent = branch.name;

    // Update Directions Button URL
    const directionsBtn = document.getElementById('branch-directions-btn');
    if (directionsBtn) directionsBtn.href = branch.mapsDirectionsUrl;

    // Update WhatsApp Button URL for specific branch
    const whatsappBtn = document.getElementById('branch-whatsapp-btn');
    if (whatsappBtn) whatsappBtn.href = branch.whatsappLink;

    // Update Map Iframe Frame Source
    const mapIframe = document.getElementById('branch-map-iframe');
    if (mapIframe) mapIframe.src = branch.mapsEmbedUrl;
  }

  // 2. Populate Centralized Config Data across DOM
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

    // Operating Hours
    document.querySelectorAll('[data-config="hours-weekday"]').forEach(el => {
      el.textContent = GYM_CONFIG.hours.weekday;
    });

    document.querySelectorAll('[data-config="hours-sunday"]').forEach(el => {
      el.textContent = GYM_CONFIG.hours.sunday;
    });

    // Initialize Default Active Branch (Gandhi Nagar)
    switchBranch('gandhinagar');
  }

  // Bind Branch Tab Click Events
  document.querySelectorAll('.branch-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const branchKey = btn.getAttribute('data-branch');
      switchBranch(branchKey);
    });
  });

  // 3. Header Scroll Class & Mobile Navigation Drawer
  const header = document.querySelector('.site-header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerBackdrop = document.querySelector('.drawer-backdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  function toggleMobileMenu() {
    if (!mobileToggle || !mobileDrawer || !drawerBackdrop) return;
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
      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });

  // 4. Section Active Link Highlighting on Scroll
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.nav-links .nav-link');

  if (sections.length && desktopNavLinks.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          desktopNavLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(sec => sectionObserver.observe(sec));
  }

  // 5. FAQ Accordion Toggle
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // 6. Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  if (revealElements.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // 7. Hero Parallax Scroll Effect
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
