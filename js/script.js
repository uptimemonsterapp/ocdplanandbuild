// OCD Plan & Build Inc. - Site JavaScript
document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu toggle
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('nav ul');
  if (hamburger) {
    hamburger.addEventListener('click', function () {
      navMenu.classList.toggle('active');
      hamburger.innerHTML = navMenu.classList.contains('active') ? '✕' : '☰';
    });
  }

  // Mobile dropdown toggle
  document.querySelectorAll('nav ul li').forEach(li => {
    const link = li.querySelector('a');
    const dropdown = li.querySelector('.dropdown');
    if (dropdown && link && window.innerWidth <= 768) {
      link.addEventListener('click', function (e) {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
        }
      });
    }
  });

  // Smooth scroll on # links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Contact form fake submit
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const msg = document.getElementById('formMsg');
      if (msg) {
        msg.textContent = '✓ Thank you! Your message has been received. We will contact you shortly.';
        msg.style.color = '#1a7a1a';
      }
      form.reset();
    });
  }
});
