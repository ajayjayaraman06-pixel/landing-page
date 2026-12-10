/* =========================
   1. MOBILE NAVIGATION
========================= */

// Select menu elements

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

// Open and close mobile menu

menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuButton.setAttribute("aria-expanded", isOpen);

});

// Close menu after clicking a link

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuButton.setAttribute("aria-expanded", "false");

    });

});


/* =========================
   2. DARK / LIGHT MODE
========================= */

// Select theme button

const themeButton = document.getElementById("themeButton");

// Change website theme

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    // Update button icon and accessibility label

    if (document.body.classList.contains("dark-mode")) {

        themeButton.textContent = "☀️";

        themeButton.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        themeButton.textContent = "🌙";

        themeButton.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    }

});