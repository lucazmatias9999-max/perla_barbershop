// Generic category-filter for pill groups + card grids.
// Expects: pills with [data-filter] inside #filter-pills, cards with [data-category] inside #card-grid.
function initFilters() {
  const pillContainer = document.getElementById("filter-pills");
  const grid = document.getElementById("card-grid");
  if (!pillContainer || !grid) return;

  const pills = pillContainer.querySelectorAll("[data-filter]");
  const cards = grid.querySelectorAll("[data-category]");

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => {
        p.classList.remove("pill-active");
        p.classList.add("pill-inactive");
      });
      pill.classList.add("pill-active");
      pill.classList.remove("pill-inactive");

      const filter = pill.dataset.filter;
      cards.forEach((card) => {
        const match = filter === "todos" || card.dataset.category === filter;
        if (match) {
          card.classList.remove("hidden");
          requestAnimationFrame(() => {
            card.classList.remove("opacity-0", "scale-95");
          });
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}

// Newsletter / subscribe forms: fake-submit with inline confirmation (no backend).
function initNewsletterForms() {
  document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type='email']");
      const btn = form.querySelector("button[type='submit']");
      if (!input || !input.value) return;
      const originalBtnHTML = btn.innerHTML;
      btn.innerHTML = `${Icons.check("w-4 h-4")} <span>¡Listo!</span>`;
      btn.classList.add("!bg-green-600", "hover:!bg-green-600");
      input.value = "";
      input.placeholder = "Revisa tu correo ✉️";
      setTimeout(() => {
        btn.innerHTML = originalBtnHTML;
        btn.classList.remove("!bg-green-600", "hover:!bg-green-600");
        input.placeholder = "tu@email.com";
      }, 2600);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initFilters();
  initNewsletterForms();
});
