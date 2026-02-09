function abrirGaleria(url) {
  window.location.href = url;
}

document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".hotel");

  if (!cards.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  cards.forEach(card => observer.observe(card));
});
