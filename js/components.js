// Shared site chrome: header (with mobile menu) + footer.
// Rendered into #site-header / #site-footer placeholders on every page.

const NAV_ITEMS = [
  { label: "Inicio", href: "index.html", key: "inicio" },
  { label: "Reseñas", href: "resenas.html", key: "resenas" },
  { label: "Herramientas", href: "herramientas.html", key: "herramientas" },
  { label: "Recursos", href: "recursos.html", key: "recursos" },
  { label: "Sobre ModoBoom", href: "sobre.html", key: "sobre" },
];

function renderHeader(activeKey) {
  const desktopLinks = NAV_ITEMS.map(
    (item) =>
      `<a href="${item.href}" class="nav-link ${item.key === activeKey ? "active" : ""}">${item.label}</a>`
  ).join("");

  const mobileLinks = NAV_ITEMS.map(
    (item) =>
      `<a href="${item.href}" class="text-base font-medium ${item.key === activeKey ? "text-brand-500" : "text-neutral-300"} hover:text-white transition-colors">${item.label}</a>`
  ).join("");

  const header = document.getElementById("site-header");
  header.innerHTML = `
    <div class="sticky top-0 z-50 bg-ink-900/90 backdrop-blur-md border-b border-ink-600">
      <div class="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">
        <a href="index.html" class="flex items-center gap-2.5 shrink-0 group">
          <span class="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white group-hover:rotate-[-8deg] transition-transform duration-300">
            ${Icons.zap("w-4.5 h-4.5")}
          </span>
          <span class="font-extrabold text-white text-lg tracking-tight">ModoBoom</span>
        </a>

        <nav class="hidden md:flex items-center gap-8">${desktopLinks}</nav>

        <div class="flex items-center gap-3">
          <a href="recursos.html" class="btn-primary hidden md:inline-flex px-5 py-2.5 text-sm">Suscribirme gratis</a>
          <button id="mobile-menu-btn" class="md:hidden text-white p-1.5 -mr-1.5" aria-label="Abrir menú">
            ${Icons.menu("w-6 h-6")}
          </button>
        </div>
      </div>

      <div id="mobile-menu" class="md:hidden hidden flex-col gap-5 px-6 py-6 bg-ink-800 border-b border-ink-600">
        ${mobileLinks}
        <a href="recursos.html" class="btn-primary w-full px-5 py-3 text-sm mt-1">Suscribirme gratis</a>
      </div>
    </div>
  `;

  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  btn.addEventListener("click", () => {
    const isOpen = !menu.classList.contains("hidden");
    if (isOpen) {
      menu.classList.add("hidden");
      menu.classList.remove("flex");
      btn.innerHTML = Icons.menu("w-6 h-6");
    } else {
      menu.classList.remove("hidden");
      menu.classList.add("flex");
      btn.innerHTML = Icons.x("w-6 h-6");
    }
  });
}

function renderFooter() {
  const footer = document.getElementById("site-footer");
  footer.innerHTML = `
    <footer class="border-t border-ink-600 bg-ink-900">
      <div class="max-w-7xl mx-auto px-6 py-14 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="index.html" class="flex items-center gap-2.5 mb-3">
            <span class="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center text-white">
              ${Icons.zap("w-4.5 h-4.5")}
            </span>
            <span class="font-extrabold text-white text-lg tracking-tight">ModoBoom</span>
          </a>
          <p class="text-neutral-400 text-sm max-w-xs leading-relaxed">Tácticas, herramientas e ideas para emprendedores que quieren monetizar online.</p>
        </div>

        <div>
          <h4 class="text-white font-semibold text-sm mb-4">Navegación</h4>
          <ul class="space-y-3 text-sm">
            <li><a href="index.html" class="text-brand-400 hover:text-brand-300 transition-colors">Inicio</a></li>
            <li><a href="resenas.html" class="text-neutral-400 hover:text-white transition-colors">Reseñas</a></li>
            <li><a href="herramientas.html" class="text-neutral-400 hover:text-white transition-colors">Herramientas</a></li>
            <li><a href="recursos.html" class="text-neutral-400 hover:text-white transition-colors">Recursos</a></li>
            <li><a href="#" class="text-neutral-400 hover:text-white transition-colors">Privacidad</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-white font-semibold text-sm mb-4">Síguenos</h4>
          <div class="flex gap-3">
            <a href="#" aria-label="Instagram" class="w-10 h-10 rounded-lg bg-ink-800 border border-ink-600 flex items-center justify-center text-neutral-400 hover:text-white hover:border-neutral-500 transition-colors">${Icons.instagram()}</a>
            <a href="#" aria-label="YouTube" class="w-10 h-10 rounded-lg bg-ink-800 border border-ink-600 flex items-center justify-center text-neutral-400 hover:text-white hover:border-neutral-500 transition-colors">${Icons.youtube()}</a>
            <a href="#" aria-label="LinkedIn" class="w-10 h-10 rounded-lg bg-ink-800 border border-ink-600 flex items-center justify-center text-neutral-400 hover:text-white hover:border-neutral-500 transition-colors">${Icons.linkedin()}</a>
            <a href="#" aria-label="Twitter" class="w-10 h-10 rounded-lg bg-ink-800 border border-ink-600 flex items-center justify-center text-neutral-400 hover:text-white hover:border-neutral-500 transition-colors">${Icons.twitter()}</a>
          </div>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-6">
        <div class="border-t border-ink-600 pt-8 pb-6">
          <div class="rounded-lg bg-brand-950/40 border border-brand-900/60 px-4 py-3.5 text-sm text-neutral-400 leading-relaxed">
            <span class="font-semibold text-brand-400">Aviso de afiliados:</span>
            Algunos enlaces en este sitio son enlaces de afiliado. Esto significa que podemos recibir una comisión si decides comprar a través de nuestros enlaces, sin costo adicional para ti. Solo recomendamos productos y servicios que hemos probado y en los que confiamos.
          </div>
        </div>
        <div class="border-t border-ink-600 pt-6 pb-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-neutral-500">
          <p>© 2026 ModoBoom. Todos los derechos reservados.</p>
          <p>Sin spam · Baja cuando quieras</p>
        </div>
      </div>
    </footer>
  `;
}

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  const activeKey = document.body.dataset.page || "inicio";
  renderHeader(activeKey);
  renderFooter();
  initScrollReveal();
});
