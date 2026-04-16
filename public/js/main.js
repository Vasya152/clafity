// Добавим эффект "глитч" для заголовка при наведении (опционально)
document.addEventListener('DOMContentLoaded', () => {
  const glitchElements = document.querySelectorAll('h1');
  glitchElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      el.style.animation = 'pulse-glow 0.3s ease';
    });
    el.addEventListener('animationend', () => {
      el.style.animation = '';
    });
  });

  // Анимируем появление карточек
  const cards = document.querySelectorAll('.card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s, transform 0.5s';
    observer.observe(card);
  });
});