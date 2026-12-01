const CAL_COM_URL = "https://cal.com/vairouf";

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Stäng meny" : "Öppna meny");
      menuButton.textContent = isOpen ? "×" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Öppna meny");
        menuButton.textContent = "☰";
      });
    });
  }

  const bookingContainer = document.getElementById("cal-booking");
  if (bookingContainer && CAL_COM_URL.trim()) {
    bookingContainer.innerHTML = `
      <iframe
        class="cal-embed"
        src="${CAL_COM_URL}?embed=true"
        title="Bokningskalender för Vairo UF"
        loading="lazy"
        allow="payment"
      ></iframe>
      <p class="embed-fallback">
        Om kalendern inte visas,
        <a href="${CAL_COM_URL}" target="_blank" rel="noopener noreferrer">öppna bokningen här</a>.
      </p>
    `;
  }
});