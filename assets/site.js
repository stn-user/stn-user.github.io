document.documentElement.classList.add("js");

const menuToggle = document.querySelector(".menu-toggle");
const mainNavigation = document.querySelector(".main-nav");

if (menuToggle && mainNavigation) {
  const closeMenu = () => {
    mainNavigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNavigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  });

  mainNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

document.querySelectorAll("[data-mail-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const subject = String(formData.get("subject") || "Contact depuis le site Ultimate Software").trim();
    const body = [
      "Bonjour,",
      "",
      String(formData.get("message") || "").trim(),
      "",
      `Nom : ${String(formData.get("name") || "").trim()}`,
      `E-mail : ${String(formData.get("email") || "").trim()}`,
    ].join("\n");

    window.location.href = `mailto:ultimatesoftwareprivate@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});
