
// Welcome message in the browser console
console.log("Welcome to Mahmoud's Portfolio!");
console.log("Welcome to Mahmoud's Portfolio!");

// Dark Mode
const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.documentElement.classList.add("dark-mode");
}

// Update button text
function updateButton() {
    if (document.documentElement.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }
}

if (themeToggle) {
    updateButton();

    themeToggle.addEventListener("click", function () {
        document.documentElement.classList.toggle("dark-mode");

        const isDark = document.documentElement.classList.contains("dark-mode");

        localStorage.setItem("theme", isDark ? "dark" : "light");

        updateButton();
    });
}