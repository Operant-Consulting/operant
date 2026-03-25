/* ============================================================
   OPERANT — Main JS
   Scroll-triggered animations + mobile nav
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Intersection Observer for fade-in / stagger ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in, .stagger').forEach(el => {
    observer.observe(el);
  });

  // --- Mobile nav toggle ---
  const toggle = document.querySelector('.nav__toggle');
  const links = document.querySelector('.nav__links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('active');
      toggle.classList.toggle('active');
    });

    // Close nav on link click
    links.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        links.classList.remove('active');
        toggle.classList.remove('active');
      });
    });
  }

  // --- Timestamp update ---
  const tsEl = document.querySelector('[data-live-time]');
  if (tsEl) {
    const update = () => {
      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      tsEl.textContent = `${pad(now.getMonth()+1)}.${pad(now.getDate())}.${now.getFullYear()} // ${pad(now.getHours())}:${pad(now.getMinutes())} UTC`;
    };
    update();
    setInterval(update, 60000);
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
