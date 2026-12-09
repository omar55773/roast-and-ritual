/* Roast & Ritual – vanilla JS */
(() => {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  /* ---------- Mobile menu ---------- */
  const burger = $('#burger');
  const nav = $('#nav');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Cart counter ---------- */
  let count = 0;
  const badge = $('#cartCount');
  $$('.add').forEach((btn) => btn.addEventListener('click', () => {
    count++;
    badge.textContent = count;
    $('#cart').setAttribute('aria-label', `Cart, ${count} item${count > 1 ? 's' : ''}`);
    badge.classList.remove('bump');
    void badge.offsetWidth; // restart animation
    badge.classList.add('bump');

    // brief "Added" feedback on the button
    btn.textContent = 'Added ✓';
    btn.classList.add('added');
    setTimeout(() => { btn.textContent = 'Add to Cart'; btn.classList.remove('added'); }, 1200);
  }));

  /* ---------- Scroll reveal ---------- */
  const items = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { threshold: 0.15 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('in')); // no-IO fallback
  }

  /* ---------- Subscription form ---------- */
  const form = $('#subForm');
  const msg = $('#subMsg');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.elements[0];
    if (!email.value.trim() || !email.checkValidity()) {
      msg.textContent = 'Please enter a valid email address.';
      return;
    }
    msg.textContent = `Welcome to the club! Your 15% code is on its way to ${email.value.trim()}.`;
    form.reset(); // shortcut: no backend, connect to your email provider
  });

  $('#year').textContent = new Date().getFullYear();
})();
