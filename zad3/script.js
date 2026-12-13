const toggleButton = document.querySelector("#toggle");
const detailsSection = document.querySelector("#details");
const themeButton = document.querySelector("#theme-toggle");

if (toggleButton && detailsSection) {
  toggleButton.addEventListener("click", () => {
    const isHidden = detailsSection.hidden;
    detailsSection.hidden = !isHidden;
    toggleButton.setAttribute("aria-expanded", String(isHidden));
    toggleButton.textContent = isHidden
      ? "Ukryj dodatkowe informacje"
      : "Pokaż dodatkowe informacje";
  });
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.textContent = isDark ? "Motyw jasny ☀️" : "Motyw ciemny 🌙";
  });
}
