/* ============================================
   PRACHI SOLSE — PORTFOLIO JAVASCRIPT
   Smooth interactions & animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Smooth Scroll for Nav Links ----
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      const target = href === '#' ? document.body : document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu if open
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  // ---- Navbar scroll effect ----
  const navbar = document.querySelector('.navbar');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  // ---- Active nav link on scroll ----
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  const highlightNav = () => {
    const scrollPos = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach(item => item.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', highlightNav, { passive: true });

  // ---- Mobile Hamburger Menu ----
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
  });

  // ---- Scroll-triggered fade-in animations ----
  const fadeElements = document.querySelectorAll('.fade-in-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  fadeElements.forEach(el => observer.observe(el));

  // ---- Keyboard access for cards ----
  document.querySelectorAll('.project-card, .certificate-card[data-cert-img]').forEach(card => {
    card.tabIndex = 0;
    card.addEventListener('keydown', e => {
      if (e.target === card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); card.click(); }
    });
  });

  // ---- Project Modals ----
  const projectCards = document.querySelectorAll('.project-card');
  const modalOverlays = document.querySelectorAll('.modal-overlay');
  const modalCloseButtons = document.querySelectorAll('.modal-close');

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const modalId = card.getAttribute('data-modal');
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  const closeModal = (modal) => {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  modalCloseButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeModal(btn.closest('.modal-overlay'));
    });
  });

  modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  // Close modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(modal => closeModal(modal));
      // Also close certificate lightbox
      const lightbox = document.querySelector('.cert-lightbox.active');
      if (lightbox) lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  });

  // ---- Certificate Lightbox ----
  const certCards = document.querySelectorAll('.certificate-card[data-cert-img]');
  const certLightbox = document.getElementById('certLightbox');
  const certLightboxImg = certLightbox ? certLightbox.querySelector('img') : null;

  certCards.forEach(card => {
    card.addEventListener('click', () => {
      const imgSrc = card.querySelector('img').getAttribute('src');
      if (imgSrc && certLightboxImg && certLightbox) {
        certLightboxImg.src = imgSrc;
        certLightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (certLightbox) {
    certLightbox.addEventListener('click', () => {
      certLightbox.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // ---- "See My Work" button click stops propagation ----
  document.querySelectorAll('.btn-see-work').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.project-card');
      if (card) card.click();
    });
  });

});
