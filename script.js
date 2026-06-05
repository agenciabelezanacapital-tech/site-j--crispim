/* =====================================================
   JÔ CRISPIM MEGA HAIR — script.js
   ===================================================== */

(function () {
  'use strict';

  /* --- Header shadow on scroll --- */
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 8);
    }, { passive: true });
  }

  /* --- FAQ Accordion --- */
  var faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');

      /* Close all open items */
      faqItems.forEach(function (other) {
        other.classList.remove('open');
        var otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      /* Open the clicked one if it was closed */
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* --- Fade-in on scroll via IntersectionObserver --- */
  var fadeEls = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window && fadeEls.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    fadeEls.forEach(function (el) { observer.observe(el); });
  } else {
    /* Fallback for browsers without IntersectionObserver */
    fadeEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* --- Track WhatsApp clicks (GTM / GA4 compatible dataLayer push) --- */
  document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'whatsapp_click',
          event_category: 'CTA',
          event_label: link.dataset.source || 'generic'
        });
      }
    });
  });

})();
