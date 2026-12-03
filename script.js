const phone = "573122456581";
const catalogUrl = "Catalogo_Kahu_Vet_2026__.pdf";

function whatsappUrl(message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function downloadCatalog() {
  const link = document.createElement("a");
  link.href = catalogUrl;
  link.download = "Catalogo_Kahu_Vet_2026__.pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

// Captura estos botones antes que los manejadores de WhatsApp o artículos.
document.addEventListener("click", (event) => {
  const control = event.target.closest("a, button");
  if (!control) return;

  const label = control.textContent
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

  if (label.includes("consultar disponibilidad") || label.includes("leer articulo")) {
    event.preventDefault();
    event.stopImmediatePropagation();
    downloadCatalog();
  }
}, true);

const generalMessage = "Hola, quiero agendar una cita en Kahu Vet.";

document.querySelectorAll("[data-wa]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const value = link.dataset.wa;
    let message = generalMessage;

    if (value !== "general") {
      if (value === "Peluquería y spa") {
        message = "Hola, quiero reservar una cita de peluquería o spa para mi mascota en Kahu Vet.";
      } else if (value === "Atención veterinaria a domicilio") {
        message = "Hola, quisiera consultar la disponibilidad de atención veterinaria a domicilio.";
      } else if (["Alimentos y concentrados", "Snacks y premios", "Medicamentos veterinarios", "Higiene y cuidado", "Accesorios", "Juguetes", "Productos para perros", "Productos para gatos"].includes(value)) {
        message = `Hola, quisiera consultar si tienen disponible productos de la categoría ${value} y conocer más información.`;
      } else {
        message = `Hola, estoy interesado en agendar ${value.toLowerCase()} en Kahu Vet. ¿Me pueden brindar información sobre disponibilidad?`;
      }
    }

    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  menuToggle.setAttribute("aria-label", open ? "Abrir menú" : "Cerrar menú");
  mainNav.classList.toggle("open", !open);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    mainNav.classList.remove("open");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelectorAll(".article-modal").forEach((modal) => {
  modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
});

document.querySelector("[data-open-privacy]").addEventListener("click", () => {
  document.querySelector("#privacy-modal").showModal();
});
