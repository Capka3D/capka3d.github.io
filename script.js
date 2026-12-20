const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const quoteForm = document.querySelector(".quote-form");
const quoteProduct = document.querySelector("[name='producto']");
const quoteMaterial = document.querySelector("[name='material']");
const quoteDetails = document.querySelector("[name='detalles']");
const catalogFilters = document.querySelectorAll(".catalog-filter");
const catalogItems = document.querySelectorAll(".product[data-category]");

const WHATSAPP_NUMBER = "59892467494";

menuToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".site-nav a, .header-cta").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("nav-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// Las piezas del catálogo son de PLA y no necesitan archivo ni detalles.
function syncQuoteForm() {
  const isCatalog = quoteProduct.value !== "";
  quoteMaterial.closest("label").hidden = isCatalog;
  quoteDetails.required = !isCatalog;
}

if (quoteForm) {
  quoteProduct.addEventListener("change", syncQuoteForm);
  // pageshow: el navegador puede restaurar el formulario al recargar o volver.
  window.addEventListener("pageshow", syncQuoteForm);
  quoteForm.querySelector("[type='submit']").disabled = false;
}

document.querySelectorAll("[data-quote-product]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    quoteProduct.value = event.currentTarget.dataset.quoteProduct;
    syncQuoteForm();
    quoteDetails.focus({ preventScroll: true });
    quoteForm.scrollIntoView();
  });
});

catalogFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const selectedCategory = filter.dataset.filter;

    catalogFilters.forEach((button) => {
      const isActive = button === filter;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    catalogItems.forEach((item) => {
      item.hidden = selectedCategory !== "all" && item.dataset.category !== selectedCategory;
    });
  });
});

quoteForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(event.currentTarget);
  const product = data.get("producto");
  const details = data.get("detalles").trim();
  const message = [
    product
      ? `Hola, quiero consultar por: ${product}.`
      : "Hola, quiero cotizar una impresión 3D con CAPKA3D.",
    `Nombre: ${data.get("nombre")}`,
    !product && `Material: ${data.get("material")}`,
    `Color: ${data.get("color")}`,
    `Cantidad: ${data.get("cantidad")}`,
    details && `Detalles: ${details}`,
    !product && "Tengo el archivo listo para adjuntar.",
  ].filter(Boolean).join("\n");

  const phone = WHATSAPP_NUMBER.trim();
  const url = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
});
