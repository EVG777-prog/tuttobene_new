const toTopBtn = document.getElementById('toTopBtn');

if (toTopBtn) {
  const toggleToTopVisibility = () => {
    toTopBtn.style.display = window.scrollY > 200 ? 'block' : 'none';
  };

  window.addEventListener('scroll', toggleToTopVisibility, { passive: true });
  toggleToTopVisibility();

  toTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
