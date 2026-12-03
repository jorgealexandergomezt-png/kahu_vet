const phone = "573122456581";

function whatsappUrl(message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

const catalogUrl = "Catalogo_Kahu_Vet_2026__.pdf";

function downloadCatalog() {
  const link = document.createElement("a");
  link.href = catalogUrl;
  link.download = "Catalogo_Kahu_Vet_2026__.pdf";
  link.target = "_blank";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

const generalMessage = "Hola, quiero agendar una cita en Kahu Vet.";

document.querySelectorAll("[data-wa]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    if (link.classList.contains("availability-download") || link.hasAttribute("data-download-catalog")) {
      downloadCatalog();
      return;
    }

    const value = link.dataset.wa;
    let message = generalMessage;

    if (value !== "general") {
      if (value === "Peluquería y spa") {
        message = "Hola, quiero reservar una cita de peluquería o spa para mi mascota en Kahu Vet.";
      } else if (value === "Atención veterinaria a domicilio") {
        message = "Hola, quisiera consultar la disponibilidad de atención veterinaria a domicilio.";
      } else if (["Alimentos y concentrados","Snacks y premios","Medicamentos veterinarios","Higiene y cuidado","Accesorios","Juguetes","Productos para perros","Productos para gatos"].includes(value)) {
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

const articles = {
  alimentacion: {
    title: "Una alimentación responsable comienza con conocer a tu mascota",
    body: "<p>La alimentación debe ajustarse a la edad, el tamaño, el nivel de actividad y las necesidades de salud de cada perro o gato. Evita cambios bruscos de alimento y consulta siempre ante dudas.</p>"
  },
  prevencion: {
    title: "Vacunación y desparasitación: información útil para cuidar a tu compañero",
    body: "<p>Los esquemas de vacunación y desparasitación pueden variar según la edad, el estilo de vida y la región. Un profesional veterinario puede recomendar el calendario adecuado para cada mascota.</p>"
  },
  higiene: {
    title: "Cuidado del pelaje y hábitos de higiene",
    body: "<p>El cepillado ayuda a retirar pelo suelto y revisar la piel, pero la frecuencia depende del tipo de pelaje y cada animal. Usa productos apropiados para mascotas y evita aplicar productos humanos sin indicación profesional.</p>"
  }
};

const articleModal = document.querySelector("#article-modal");
const modalContent = document.querySelector("#modal-content");

document.querySelectorAll(".article-read").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    downloadCatalog();
  });
});

document.querySelectorAll(".availability-download").forEach((button) => {
  button.addAttribute?.("data-download-catalog", "true");
  button.setAttribute("data-download-catalog", "true");
});

document.querySelectorAll(".article-modal").forEach((modal) => {
  modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });
});

document.querySelector("[data-open-privacy]").addEventListener("click", () => {
  document.querySelector("#privacy-modal").showModal();
});
