// Marks that JavaScript is running (enables the mobile menu and animations)
document.documentElement.classList.add('js');
const $ = (selector) => document.querySelector(selector);

// Dark / light theme, remembered when the browser allows it
const themeBtn = $('#themeBtn');
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
}
let saved;
try { saved = localStorage.getItem('theme'); } catch (e) {}
setTheme(saved || 'dark'); // dark navy is the default
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// Mobile menu
const menu = $('#menu');
const menuBtn = $('#menuBtn');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.addEventListener('click', () => toggleMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.tagName === 'A') toggleMenu(false); });

// Reveal sections on scroll (threshold 0 so tall sections also appear on phones)
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
});
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Contact form: validate, then open the visitor's email app
const form = $('#contactForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;
  ['name', 'email', 'subject', 'message'].forEach((name) => {
    const field = form.elements[name];
    const value = field.value.trim();
    let error = value ? '' : 'Please fill in this field.';
    if (name === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      error = 'Enter a valid email address.';
    }
    field.setAttribute('aria-invalid', Boolean(error));
    field.nextElementSibling.textContent = error;
    if (error) valid = false;
  });
  if (!valid) { $('#status').textContent = ''; return; }

  const data = Object.fromEntries(new FormData(form));
  const body = `${data.message}\n\nFrom: ${data.name} (${data.email})`;
  location.href = `mailto:divyaparikela087@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
  $('#status').textContent = 'Your email app should open. Press send there to deliver the message.';
});
