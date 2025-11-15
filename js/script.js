let mobileMenu = document.querySelector(".nav .mobile-menu");
let closeButton = document.querySelector(".nav .mobile-menu .close-btn");
let effectLaye = document.querySelector(".nav .effect-layer");
document.querySelector(".nav .menu-icon").onclick = function () {
  console.log("Hello");
  mobileMenu.classList.add("active");
  effectLaye.classList.add("add-effect");
};
console.log(closeButton);
closeButton.onclick = function () {
  mobileMenu.classList.remove("active");
  effectLaye.classList.remove("add-effect");
};

let links = document.querySelectorAll(
  ".nav .mobile-menu .nav-mobile-list ul li a"
);
console.log(links);
links.forEach((link) => {
  link.onclick = function () {
    console.log("HIII");

    mobileMenu.classList.remove("active");
    effectLaye.classList.remove("add-effect");
  };
});

let subscribeNowBtn = document.querySelector(
  ".nav .mobile-menu .mobile-subscribe-btn a"
);
subscribeNowBtn.onclick = function () {
  console.log("Melad");
  mobileMenu.classList.remove("active");
  effectLaye.classList.remove("add-effect");
};
