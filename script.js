function setupCarousel(carouselId, prevId, nextId) {
  const carousel = document.getElementById(carouselId);
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);

  if (carousel && prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      carousel.scrollBy({
        left: -carousel.clientWidth * 0.8,
        behavior: "smooth",
      });
    });

    nextBtn.addEventListener("click", () => {
      carousel.scrollBy({
        left: carousel.clientWidth * 0.8,
        behavior: "smooth",
      });
    });
  }
}

setupCarousel("projectsCarousel", "projPrev", "projNext");
setupCarousel("artCarousel", "artPrev", "artNext");

const sparklesLayer = document.querySelector(".sparkles-layer");

if (sparklesLayer) {
  const sparklesData = [
    // Левое поле
    {
      top: "8%",
      left: "2.2%",
      size: 18,
      color: "#d48363",
      duration: "4.2s",
      delay: "0s",
    },
    {
      top: "17%",
      left: "5.2%",
      size: 9,
      color: "#c9965b",
      duration: "3.1s",
      delay: "0.8s",
    },
    {
      top: "26%",
      left: "1.6%",
      size: 13,
      color: "#d48363",
      duration: "4.8s",
      delay: "1.5s",
    },
    {
      top: "37%",
      left: "4.5%",
      size: 17,
      color: "#c9965b",
      duration: "3.9s",
      delay: "0.4s",
    },
    {
      top: "48%",
      left: "2.4%",
      size: 10,
      color: "#7d8874",
      duration: "3.5s",
      delay: "2.0s",
    },
    {
      top: "59%",
      left: "5.0%",
      size: 15,
      color: "#d48363",
      duration: "4.6s",
      delay: "1.1s",
    },
    {
      top: "70%",
      left: "1.8%",
      size: 12,
      color: "#c9965b",
      duration: "3.7s",
      delay: "2.4s",
    },
    {
      top: "81%",
      left: "4.1%",
      size: 18,
      color: "#d48363",
      duration: "5.0s",
      delay: "0.6s",
    },
    {
      top: "91%",
      left: "2.5%",
      size: 10,
      color: "#7d8874",
      duration: "4.0s",
      delay: "1.7s",
    },

    // Правое поле
    {
      top: "10%",
      right: "2.8%",
      size: 16,
      color: "#d48363",
      duration: "4.4s",
      delay: "0.3s",
    },
    {
      top: "21%",
      right: "5.1%",
      size: 10,
      color: "#c9965b",
      duration: "3.3s",
      delay: "1.4s",
    },
    {
      top: "31%",
      right: "1.9%",
      size: 18,
      color: "#d48363",
      duration: "4.9s",
      delay: "0.9s",
    },
    {
      top: "42%",
      right: "4.4%",
      size: 11,
      color: "#7d8874",
      duration: "3.6s",
      delay: "2.2s",
    },
    {
      top: "53%",
      right: "2.3%",
      size: 15,
      color: "#c9965b",
      duration: "4.5s",
      delay: "0.5s",
    },
    {
      top: "64%",
      right: "4.9%",
      size: 9,
      color: "#d48363",
      duration: "3.2s",
      delay: "1.9s",
    },
    {
      top: "74%",
      right: "2.0%",
      size: 17,
      color: "#d48363",
      duration: "4.7s",
      delay: "1.2s",
    },
    {
      top: "84%",
      right: "4.2%",
      size: 12,
      color: "#c9965b",
      duration: "3.8s",
      delay: "2.6s",
    },
    {
      top: "93%",
      right: "2.7%",
      size: 14,
      color: "#7d8874",
      duration: "4.3s",
      delay: "0.7s",
    },
  ];

  sparklesData.forEach((item) => {
    const el = document.createElement("span");
    el.className = "sparkle";
    el.style.top = item.top;
    if (item.left) el.style.left = item.left;
    if (item.right) el.style.right = item.right;
    el.style.setProperty("--size", `${item.size}px`);
    el.style.setProperty("--sparkle-color", item.color);
    el.style.setProperty("--duration", item.duration);
    el.style.setProperty("--delay", item.delay);
    sparklesLayer.appendChild(el);
  });
}
