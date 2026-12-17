const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme !== 'light') {
  document.body.classList.add('dark-mode');
}

function updateThemeButton() {
  const isDark = document.body.classList.contains('dark-mode');
  themeToggle.innerHTML = `<i class="fas fa-${isDark ? 'sun' : 'moon'}"></i>`;
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

if (themeToggle) {
  updateThemeButton();
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('portfolio-theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    updateThemeButton();
  });
}

const menuToggle = document.getElementById('menu-toggle');
const primaryNavigation = document.getElementById('primary-navigation');

function closeNavigation() {
  if (!menuToggle || !primaryNavigation) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
  menuToggle.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
  primaryNavigation.classList.remove('is-open');
}

if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    menuToggle.innerHTML = `<i class="fas fa-${isOpen ? 'xmark' : 'bars'}" aria-hidden="true"></i>`;
    primaryNavigation.classList.toggle('is-open', isOpen);
  });
  primaryNavigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNavigation));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeNavigation();
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${current}`));
}, { passive: true });

const readMoreButton = document.getElementById('read-more-btn');
const moreText = document.getElementById('more-text');
if (readMoreButton && moreText) {
  readMoreButton.addEventListener('click', (event) => {
    event.preventDefault();
    const isHidden = moreText.style.display === 'none' || !moreText.style.display;
    moreText.style.display = isHidden ? 'block' : 'none';
    readMoreButton.textContent = isHidden ? 'Read Less' : 'Read More';
  });
}

['photo', 'traveling-item', 'reading-item', 'cinema-item'].forEach((triggerId) => {
  const trigger = document.getElementById(triggerId);
  if (!trigger) return;
  trigger.addEventListener('click', () => {
    const child = trigger.querySelector('ul, ol');
    if (child) child.style.display = child.style.display === 'none' ? 'block' : 'none';
  });
});

const gallery = document.querySelector('.gallery');
const images = document.querySelectorAll('.gallery img');
const modal = document.getElementById('imageModal');
const fullImage = document.getElementById('fullImage');
const closeButton = document.querySelector('.close');
let currentIndex = 0;

function showImage(index) {
  currentIndex = (index + images.length) % images.length;
  fullImage.src = images[currentIndex].src;
  modal.style.display = 'block';
}

if (gallery && images.length && modal && fullImage) {
  images.forEach((image, index) => image.addEventListener('click', () => showImage(index)));
  document.querySelector('.gallery-btn.prev')?.addEventListener('click', () => gallery.scrollBy({ left: -300, behavior: 'smooth' }));
  document.querySelector('.gallery-btn.next')?.addEventListener('click', () => gallery.scrollBy({ left: 300, behavior: 'smooth' }));
  document.querySelector('.modal .prev')?.addEventListener('click', () => showImage(currentIndex - 1));
  document.querySelector('.modal .next')?.addEventListener('click', () => showImage(currentIndex + 1));
  closeButton?.addEventListener('click', () => { modal.style.display = 'none'; });
  modal.addEventListener('click', (event) => { if (event.target === modal) modal.style.display = 'none'; });
}

document.addEventListener('keydown', (event) => {
  if (!modal || modal.style.display !== 'block') return;
  if (event.key === 'Escape') modal.style.display = 'none';
  if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
  if (event.key === 'ArrowRight') showImage(currentIndex + 1);
});
