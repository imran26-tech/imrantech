document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }

  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('clientName').value.trim();
      const type = document.getElementById('projectType').value;

      formFeedback.style.display = 'block';
      formFeedback.textContent = `Thank you, ${name}! Your inquiry for "${type}" has been recorded. I will get back to you shortly.`;
      contactForm.reset();
    });
  }
});