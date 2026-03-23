// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const savedTheme = localStorage.getItem('theme');

if (savedTheme) {
  body.className = savedTheme;
  themeToggle.textContent = savedTheme.includes('light') ? '🌙' : '☀️';
}

themeToggle.addEventListener('click', () => {
  const isLight = body.classList.contains('theme-light');
  body.classList.toggle('theme-light', !isLight);
  body.classList.toggle('theme-dark', isLight);

  themeToggle.textContent = !isLight ? '🌙' : '☀️';
  localStorage.setItem('theme', body.className);
});

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navList = document.querySelector('.nav-list');

hamburger.addEventListener('click', () => {
  navList.classList.toggle('open');
});

// Close menu on link click (mobile)
document.querySelectorAll('.nav-list a').forEach(link => {
  link.addEventListener('click', () => navList.classList.remove('open'));
});

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Simple contact form validation + demo submission
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('formStatus');

const setError = (field, message) => {
  const el = document.querySelector(`[data-error-for="${field}"]`);
  if (el) el.textContent = message || '';
};

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  let valid = true;

  if (!name) { setError('name', 'Please enter your name'); valid = false; } else setError('name', '');
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) { setError('email', 'Enter a valid email'); valid = false; } else setError('email', '');
  if (!message || message.length < 10) { setError('message', 'Message should be at least 10 characters'); valid = false; } else setError('message', '');

  if (!valid) return;

  statusEl.textContent = 'Sending...';

  // Simulate send; replace with real endpoint or mail link
  setTimeout(() => {
    statusEl.textContent = 'Thanks! Your message has been sent.';
    form.reset();
  }, 800);
});