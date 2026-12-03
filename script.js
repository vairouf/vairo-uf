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
(function (C, A, L) {
    let p = function (a, ar) { a.q.push(ar); };
    let d = C.document;

    C.Cal = C.Cal || function () {
        let cal = C.Cal;
        let ar = arguments;

        if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            d.head.appendChild(
                d.createElement("script")
            ).src = A;
            cal.loaded = true;
        }

        if (ar[0] === L) {
            const api = function () {
                p(api, arguments);
            };
            const namespace = ar[1];
            api.q = api.q || [];

            if (typeof namespace === "string") {
                cal.ns[namespace] = cal.ns[namespace] || api;
                p(cal.ns[namespace], ar);
                p(cal, ["initNamespace", namespace]);
            } else {
                p(cal, ar);
            }
            return;
        }

        p(cal, ar);
    };
})(window, "https://app.cal.com/embed/embed.js", "init");

Cal("init", "rekond", {
    origin: "https://app.cal.com"
});

Cal.config = Cal.config || {};
Cal.config.forwardQueryParams = true;

Cal.ns.rekond("inline", {
    elementOrSelector: "#my-cal-inline-rekond",
    config: {
        layout: "month_view",
        useSlotsViewOnSmallScreen: "true"
    },
    calLink: "vairouf/rekond"
});

Cal.ns.rekond("ui", {
    hideEventTypeDetails: false,
    layout: "month_view"
});
