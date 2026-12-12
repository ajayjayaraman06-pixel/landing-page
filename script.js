/* =========================
   1. MOBILE NAVIGATION
========================= */

const header = document.querySelector("header");
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

function setMenuOpen(open) {
    navLinks.classList.toggle("active", open);
    menuButton.setAttribute("aria-expanded", String(open));
}

menuButton.addEventListener("click", function () {
    setMenuOpen(!navLinks.classList.contains("active"));
});

navLinks.addEventListener("click", function (event) {
    if (event.target.closest("[data-target]")) setMenuOpen(false);
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navLinks.classList.contains("active")) {
        setMenuOpen(false);
        menuButton.focus();
    }
});

document.addEventListener("click", function (event) {
    const trigger = event.target.closest("[data-target]");
    if (trigger) {
        const target = document.getElementById(trigger.dataset.target);
        if (target) target.scrollIntoView();
    }
    if (navLinks.classList.contains("active") && !header.contains(event.target)) {
        setMenuOpen(false);
    }
});


/* =========================
   2. DARK / LIGHT MODE
========================= */

const themeButton = document.getElementById("themeButton");

function applyTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    themeButton.textContent = isDark ? "☀️" : "🌙";
    themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme ? savedTheme === "dark" : prefersDark);

themeButton.addEventListener("click", function () {
    const isDark = !document.body.classList.contains("dark");
    applyTheme(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
});
