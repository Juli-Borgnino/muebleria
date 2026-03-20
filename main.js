/* ============================================================
   AMBAR DECO - main.js
   - Header sticky con efecto de scroll
   - Menu hamburger mobile
   - Animaciones de entrada (Intersection Observer)
   - Smooth scroll para anclas
   ============================================================ */

(function () {
  'use strict';

  const header      = document.getElementById('header');
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');
  const reveals     = document.querySelectorAll('.reveal');
  const navLinks    = document.querySelectorAll('.nav__link');

  /* Header scroll */
  function onScroll () {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    updateActiveNavLink();
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* Nav link activo */
  function updateActiveNavLink () {
    const sections = document.querySelectorAll('section[id], footer[id]');
    let current = '';
    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= 90) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  /* Hamburger */
  hamburger.addEventListener('click', toggleMenu);

  function toggleMenu () {
    mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
  }

  function openMenu () {
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu () {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('click', function (e) {
    if (mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
      closeMenu();
      hamburger.focus();
    }
  });

  /* Reveal on scroll */
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  /* Smooth scroll */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const headerHeight = header.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });

  /* Nav link active style */
  const style = document.createElement('style');
  style.textContent = '.nav__link.active { color: var(--brown-dark); } .nav__link.active::after { width: 100%; }';
  document.head.appendChild(style);

  /* Product cards stagger */
  const cardObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card = entry.target;
        const siblings = Array.from(card.parentElement.children);
        const index = siblings.indexOf(card);
        card.style.transitionDelay = (index * 0.08) + 's';
        card.classList.add('revealed');
        cardObserver.unobserve(card);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.product-card').forEach(card => {
    card.classList.add('reveal');
    cardObserver.observe(card);
  });

  onScroll();

})();
