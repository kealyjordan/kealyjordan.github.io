
// ==============================
// KEALY JORDAN PORTFOLIO
// Interactive Features
// ==============================

// Dark Mode Toggle

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀";
        themeButton.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeButton.textContent = "☾";
        themeButton.setAttribute("aria-label", "Switch to dark mode");
    }
});

// Mobile Navigation

const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("nav-links");

menuButton.addEventListener("click", function () {
    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    menuButton.textContent = isOpen ? "✕" : "☰";
});

// Close mobile menu after selecting a link

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navigation.classList.remove("active");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
    });
});

// Scroll Reveal Animation

const sections = document.querySelectorAll(
    ".section-heading, .about-content, .timeline-item, " +
    ".experience-card, .leadership-card, .skill-group, .project-card"
);

sections.forEach(function (section) {
    section.classList.add("reveal");
});

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

sections.forEach(function (section) {
    observer.observe(section);
});

// Automatically Update Copyright Year

document.getElementById("year").textContent =
    new Date().getFullYear();
