'use strict';
const root = document.documentElement;
const nav = document.querySelector('#nav');
const menu = document.querySelector('.menu-toggle');
const themeButton = document.querySelector('.theme-toggle');
function preference(key, fallback) {
  try { return localStorage.getItem(key) || fallback; }
  catch (_) { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch (_) {}
}
function setTheme(theme) {
  theme = theme === 'light' ? 'light' : 'dark';
  root.dataset.theme = theme;
  save('ea-theme', theme);
  const light = theme === 'light';
  const label = light ? 'Switch to dark theme' : 'Switch to light theme';
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
  document.querySelector('meta[name="theme-color"]').content = light ? '#f5f7fa' : '#0b111b';
}
setTheme(preference('ea-theme', 'dark'));
themeButton.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(nav.classList.toggle('open'))));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMenu(); });
document.querySelectorAll('[data-print]').forEach(b => b.addEventListener('click', () => window.print()));
