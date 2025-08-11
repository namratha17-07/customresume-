// You can later add scroll-based animation logic or typing effects here
// Currently used just for placeholder
// script.js
document.addEventListener("DOMContentLoaded", () => {
  const fadeIns = document.querySelectorAll('.fade-in');
  fadeIns.forEach(el => {
    el.style.opacity = 0;
    setTimeout(() => {
      el.style.opacity = 1;
      el.style.transition = 'opacity 1.5s ease-in';
    }, 100);
  });
});
