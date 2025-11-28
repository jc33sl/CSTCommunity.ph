const root = document.documentElement;

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  root.classList.add("dark");
}

// Toggle button
const toggle = document.getElementById("themeToggle");
if (toggle) {
  toggle.onclick = () => {
    root.classList.toggle("dark");

    // Save setting
    localStorage.setItem("theme",
      root.classList.contains("dark") ? "dark" : "light"
    );

    toggle.textContent = root.classList.contains("dark")
      ? "Light mode"
      : "Dark mode";
  };
}