// Split たまごっち title into per-character spans with rainbow colors
const tamaEl = document.querySelector('.h1-tama');
if (tamaEl) {
  const colors = ['#FF5BA7', '#FF8C42', '#FFD84B', '#3ECFB0', '#5BB5F5', '#C07BEA'];
  tamaEl.innerHTML = [...tamaEl.textContent]
    .map((ch, i) => {
      const color = colors[i % colors.length];
      return `<span class="h1-char" style="color:${color};animation-delay:${0.18 + i * 0.08}s">${ch}</span>`;
    })
    .join('');
}

// Scroll-triggered card entrance
// Delay start until hero animation finishes (~1.5s)
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = '0.05s';
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

setTimeout(() => {
  document.querySelectorAll('.machine-card').forEach(card => observer.observe(card));
}, 1500);
