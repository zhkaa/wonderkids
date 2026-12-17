// Endless slider: an arrow or a swipe moves the first card to the end, or the last one to the start.
(() => {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const list = slider.querySelector("[data-slider-list]");

    const move = (direction) => {
      const items = [...list.children];
      const step = items[1].offsetLeft - items[0].offsetLeft;

      if (direction > 0) list.append(items[0]);
      else list.prepend(items[items.length - 1]);

      if (calm.matches) return;

      const wrapped = direction > 0 ? items[0] : items[items.length - 1];
      items.forEach((item) => {
        item.animate(
          [{ transform: `translateX(${direction * step}px)`, opacity: item === wrapped ? 0 : 1 }, { transform: "none", opacity: 1 }],
          { duration: 450, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)" },
        );
      });
    };

    slider.querySelector("[data-slider-prev]").addEventListener("click", () => move(-1));
    slider.querySelector("[data-slider-next]").addEventListener("click", () => move(1));

    let startX = 0;
    let startY = 0;

    list.addEventListener("touchstart", (event) => {
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
    }, { passive: true });

    list.addEventListener("touchend", (event) => {
      const x = event.changedTouches[0].clientX - startX;
      const y = event.changedTouches[0].clientY - startY;
      if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) move(x < 0 ? 1 : -1);
    });
  });
})();
