const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector(".primary-nav");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  }
});

document.querySelectorAll(".service-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const service = link.dataset.service;
    const message = `Hello Decoevent, I would like to enquire about ${service}.`;
    window.open(`https://wa.me/971567612221?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
});

const form = document.querySelector("#contact-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = [
    { id: "name", label: "Name" },
    { id: "phone", label: "Phone" },
    { id: "service", label: "Service" },
    { id: "message", label: "Message" },
  ];

  let isValid = true;
  const values = {};

  fields.forEach(({ id, label }) => {
    const input = form.elements[id];
    const error = document.querySelector(`#${id}-error`);
    const value = input.value.trim();

    if (!value) {
      error.textContent = `Please enter ${label.toLowerCase()}`;
      input.setAttribute("aria-invalid", "true");
      isValid = false;
    } else {
      error.textContent = "";
      input.removeAttribute("aria-invalid");
      values[id] = value;
    }
  });

  if (!isValid) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const message = [
    "Hello Decoevent,",
    "",
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    `Service required: ${values.service}`,
    `Message: ${values.message}`,
  ].join("\n");

  window.open(`https://wa.me/971567612221?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

document.querySelector("#year").textContent = new Date().getFullYear();
