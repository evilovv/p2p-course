const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

const form = document.getElementById("cta-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = form.querySelector("input").value;
  alert("Спасибо! Доступ к курсу EVILOVV отправлен на " + email);
  form.reset();
});