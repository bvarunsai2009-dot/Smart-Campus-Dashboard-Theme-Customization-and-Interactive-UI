
const themeButton = document.getElementById("themeButton");
const themeLabel = document.getElementById("themeLabel");
const themeIcon = document.getElementById("themeIcon");

const page = document.documentElement;

// Change the website theme
function setTheme(theme) {
  page.dataset.theme = theme;

  const isDark = theme === "dark";

  themeButton.setAttribute("aria-pressed", String(isDark));
  themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
  themeIcon.textContent = isDark ? "☀" : "☾";
}

// Load saved theme or follow device preference
const savedTheme = localStorage.getItem("campus-theme");

const prefersDark = window.matchMedia(
  "(prefers-color-scheme: dark)"
).matches;

setTheme(savedTheme || (prefersDark ? "dark" : "light"));

// Toggle theme when button is clicked
themeButton.addEventListener("click", () => {
  const nextTheme =
    page.dataset.theme === "dark" ? "light" : "dark";

  setTheme(nextTheme);

  // Save user's preference
  localStorage.setItem("campus-theme", nextTheme);
});
