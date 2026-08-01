// ═══════════════════════════════════════════════════════════════
// tejjj.is-a.dev — script.js
// Interactive Scrapbook Engine (24-Section Edition)
// Combined features:
// - IntersectionObserver reveal animations
// - Mouse parallax for paper cutout assets
// - 3D Card tilt effects across all 24 section elements
// - Mobile Navigation Drawer toggle
// - Smooth anchor navigation highlight
// ═══════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {

  // 1. Intersection Observer for Scroll Reveals
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -20px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // 2. Nav shadow state on scroll
  const navContainer = document.querySelector('.paper-nav-container');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navContainer?.classList.add('scrolled');
    } else {
      navContainer?.classList.remove('scrolled');
    }
  });

  // 3. Mobile Navigation Drawer Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

  if (mobileToggle && mobileNavDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileNavDrawer.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    mobileNavDrawer.querySelectorAll('.m-nav-item').forEach(item => {
      item.addEventListener('click', () => {
        mobileNavDrawer.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Subtle Mouse Parallax on Background Cutout Assets
  const cutouts = document.querySelectorAll('.scrapbook-cutout');
  window.addEventListener('mousemove', (e) => {
    const mouseX = (e.clientX / window.innerWidth - 0.5) * 15;
    const mouseY = (e.clientY / window.innerHeight - 0.5) * 15;

    cutouts.forEach((cutout, idx) => {
      const depth = (idx + 1) * 0.3;
      cutout.style.transform = `translate(${mouseX * depth}px, ${mouseY * depth}px)`;
    });
  });

  // 5. 3D Card Hover Tilt Effect across all 24 Section Cards
  const tiltableCards = document.querySelectorAll(
    '.polaroid-card, .work-clipping, .badge-ticket, .sketch-card, .acad-cert-card, .gallery-piece, .platform-card, .voyager-card, .oss-stat-card'
  );

  tiltableCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
});
