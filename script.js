// Small touches only: header border on scroll, active nav link, gentle fade-in.
document.documentElement.classList.add('js');

document.getElementById('year').textContent = new Date().getFullYear();

const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Fade sections in as they appear
const fades = document.querySelectorAll('section.wrap:not(.hero), .project');
fades.forEach(el => el.classList.add('fade'));
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  fades.forEach(el => io.observe(el));
} else {
  fades.forEach(el => el.classList.add('in'));
}

// Highlight the nav link for the section being read
const links = [...document.querySelectorAll('.site-header nav a')];
const targets = links.map(a => document.querySelector(a.getAttribute('href')));
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  targets.forEach(t => t && spy.observe(t));
}
