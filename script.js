// Hanokin WhatsApp contact number in international format (digits only).
const HANOKIN_WHATSAPP_NUMBER = "2349018422297";
const message = "Hello Hanokin, I'd like to learn more about partnering with you.";
const whatsappUrl = `https://wa.me/${HANOKIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

["whatsapp-cta", "whatsapp-float"].forEach((id) => {
  const link = document.getElementById(id);
  if (link) link.href = whatsappUrl;
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (toggle && nav) {
  const closeMenu = () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });

  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
}


// Make the footer back-to-top control work reliably across browsers.
const backTop = document.querySelector(".back-top");
if (backTop) {
  backTop.addEventListener("click", (event) => {
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? "auto" : "smooth" });
    // Keep the URL in sync without relying on anchor navigation behavior.
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  });
}
