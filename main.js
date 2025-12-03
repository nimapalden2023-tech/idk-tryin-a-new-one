// main.js
document.addEventListener('DOMContentLoaded', function () {
  // mobile nav toggling (if you add one later)
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }

  // format ISO dates in elements that have data-date attribute
  document.querySelectorAll('[data-date]').forEach(el => {
    try {
      const d = new Date(el.dataset.date);
      if (!isNaN(d)) {
        el.textContent = d.toLocaleDateString(undefined, { year:'numeric', month:'short', day:'numeric' });
      }
    } catch(e){}
  });
});
