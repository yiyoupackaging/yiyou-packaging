/* ═══════════════════════════════════════════════
   Yiyou Packaging — Site JavaScript
   ═══════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── Mobile Menu Toggle ── */
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });

    document.addEventListener('click', function (e) {
      if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }

  /* ── Active Nav Highlight ── */
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href && currentPath.includes(href.replace(/^\.?\/?/, '').replace('index.html', ''))) {
      link.classList.add('active');
    }
  });
  if (!document.querySelector('.nav-links a.active')) {
    var homeLink = document.querySelector('.nav-links a[href*="index"]');
    if (homeLink) homeLink.classList.add('active');
  }

  /* ── Category Filter on Products Page ── */
  const categoryLinks = document.querySelectorAll('.category-filter');
  const productCards = document.querySelectorAll('.product-card');

  if (categoryLinks.length > 0 && productCards.length > 0) {
    categoryLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var category = this.getAttribute('data-category');

        /* Update active state */
        categoryLinks.forEach(function (l) { l.classList.remove('active'); });
        this.classList.add('active');

        /* Filter products */
        productCards.forEach(function (card) {
          if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /* ── Smooth Scroll ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Image lazy loading ── */
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    document.querySelectorAll('img[data-src]').forEach(function (img) {
      observer.observe(img);
    });
  }
})();
