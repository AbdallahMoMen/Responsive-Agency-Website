const navToggler = document.querySelector(".nav-toggle");
const togglerNav = document.querySelector("header .toggler-nav");
const navAnchors = document.querySelectorAll(".toggler-nav li a");

[navToggler, ...navAnchors].forEach((ele) => {
  ele.addEventListener("click", () => {
    navToggler.classList.toggle("fa-beat-fade");
    togglerNav.classList.toggle("start-0");
    togglerNav.classList.toggle("start-100");
  });
});
