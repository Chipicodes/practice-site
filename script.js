const btn = document.querySelector('.menu-btn');
const nav = document.querySelector('#nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', String(open));
}

btn.addEventListener('click', () => {
  setMenu(!nav.classList.contains('open'));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});
const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    status.textContent = 'Please fill every field correctly. Mobile number must be 10 digits.';
    form.reportValidity();
    return;
  }

  status.textContent = 'Form check passed. Sending is not connected yet.';
});
