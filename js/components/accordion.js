// One open answer at a time; the open one can be closed.
(() => {
  document.querySelectorAll("[data-accordion]").forEach((accordion) => {
    const items = [...accordion.children];

    const set = (item, open) => {
      item.classList.toggle("is-open", open);
      item.querySelector("button").setAttribute("aria-expanded", String(open));
    };

    items.forEach((item) => {
      item.querySelector("button").addEventListener("click", () => {
        const open = !item.classList.contains("is-open");
        items.forEach((other) => set(other, other === item && open));
      });
    });
  });
})();
