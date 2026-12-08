
// =====================================
// KEALY JORDAN — PORTFOLIO INTERACTIONS
// =====================================

// DARK MODE

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const darkMode = document.body.classList.contains("dark-mode");

    themeButton.textContent = darkMode ? "☀" : "☾";

    themeButton.setAttribute(
        "aria-label",
        darkMode ? "Switch to light mode" : "Switch to dark mode"
    );

    try {
        localStorage.setItem("portfolio-theme", darkMode ? "dark" : "light");
    } catch (error) {
        // The website still works if storage is unavailable.
    }
});

// RESTORE THEME PREFERENCE

try {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeButton.textContent = "☀";
        themeButton.setAttribute("aria-label", "Switch to light mode");
    }
} catch (error) {
    // Use the default light theme.
}

// MOBILE NAVIGATION

const menuButton = document.getElementById("menu-toggle");
const navigation = document.getElementById("nav-links");

menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});

// CLOSE MENU WHEN A LINK IS SELECTED

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
    });
});

// SUBTLE SCROLL ANIMATIONS

const animatedElements = document.querySelectorAll(
    ".section-heading, .about-main, .about-details, " +
    ".education-entry, .experience-entry, .leadership-entry, " +
    ".skill-column, .project-entry"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    animatedElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();
