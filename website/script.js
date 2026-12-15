// ---------- 1. Dark / light mode button ----------
const themeBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
}

applyTheme(localStorage.getItem("theme") || "light");

themeBtn.addEventListener("click", function () {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem("theme", next);
});

// ---------- 2. Contact form email check ----------
const form = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const successMsg = document.getElementById("form-success");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function showError(text) {
  emailError.textContent = text;
  emailInput.classList.add("invalid");
  successMsg.hidden = true;
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  const email = emailInput.value.trim();

  if (email === "") {
    showError("Please enter your email address.");
  } else if (!emailPattern.test(email)) {
    showError("Please enter a valid email, for example you@example.com.");
  } else {
    emailError.textContent = "";
    emailInput.classList.remove("invalid");
    successMsg.hidden = false;
    form.reset();
  }
});

emailInput.addEventListener("input", function () { // clear the error while typing
  emailError.textContent = "";
  emailInput.classList.remove("invalid");
});

// ---------- 3. Back to top button ----------
const topBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  topBtn.classList.toggle("show", window.scrollY > 300);
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
