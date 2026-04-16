/* OpenMBA — Landing Page JavaScript */

// Sticky nav shadow on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Mobile burger menu
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  burger.classList.toggle('open');
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burger.classList.remove('open');
  });
});

// Curriculum tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.curriculum__panel');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    tabBtns.forEach(b => b.classList.remove('tab-btn--active'));
    tabPanels.forEach(p => p.classList.remove('curriculum__panel--active'));

    btn.classList.add('tab-btn--active');
    document.getElementById(`tab-${target}`).classList.add('curriculum__panel--active');
  });
});

// Enroll form
const enrollForm = document.getElementById('enroll-form');
enrollForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const input = enrollForm.querySelector('input[type="email"]');
  const btn = enrollForm.querySelector('button[type="submit"]');
  const original = btn.textContent;

  btn.textContent = 'You\'re in! 🎉';
  btn.disabled = true;
  btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
  input.value = '';

  setTimeout(() => {
    btn.textContent = original;
    btn.disabled = false;
    btn.style.background = '';
  }, 4000);
});

// Intersection observer for scroll-reveal animations
const observerOpts = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOpts);

document.querySelectorAll(
  '.value-card, .step, .testimonial-card, .outcome-stat, .community__features li'
).forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`;
  observer.observe(el);
});

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('visible')) return;
});

// Helper: add visible class
const style = document.createElement('style');
style.textContent = `.visible { opacity: 1 !important; transform: none !important; }`;
document.head.appendChild(style);
