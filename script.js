// Find the dark mode button
const darkModeButton = document.getElementById("dark-mode");

// When clicked, switch the website's theme
darkModeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});
