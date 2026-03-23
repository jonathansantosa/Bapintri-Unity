const revealElements = document.querySelectorAll("[data-reveal]");

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -8% 0px",
  }
);

for (const element of revealElements) {
  revealObserver.observe(element);
}

const visualCard = document.querySelector(".visual-card");

if (visualCard && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const rotateCard = (event) => {
    const bounds = visualCard.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const rotateY = (x - 0.5) * 10;
    const rotateX = (0.5 - y) * 10;

    visualCard.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const resetCard = () => {
    visualCard.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  };

  visualCard.addEventListener("pointermove", rotateCard);
  visualCard.addEventListener("pointerleave", resetCard);
}
