const navToggler = document.querySelector(".nav-toggle");
const togglerNav = document.querySelector("header .toggler-nav");

navToggler.addEventListener("click", () => {
  navToggler.classList.toggle("fa-beat-fade");
  togglerNav.classList.toggle("start-0");
  togglerNav.classList.toggle("start-100");
});
