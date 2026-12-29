const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");


menuBtn.addEventListener("click" , (e) =>  {
navLinks.classList.toggle("open");


    const isOpen = navLinks.classList.contains("open");
    menuBtnIcon.setAttribute("class" , isOpen ? "ri-close-line" : "ri-menu-line")
});


navLinks.addEventListener("click", (e) => {
    navLinks.classList.remove("open");
    menuBtnIcon.setAttribute("class", "ri-menu-line");
});



const scrollRevealoption = {
    origin:"bottom",
    distance:"50px",
    duration:"1000",
};
 scrollReveal().revael(".header__image img", {
    ...scrollRevealoption,
    origin: "right",
 });

 scrollReveal().revael(".header__content p", {
    ...scrollRevealoption,
    origin: "500",
 });

 scrollReveal().revael(".header__content h1", {
    ...scrollRevealoption,
    origin: "1000",
 });

 scrollReveal().revael(".header__btns", {
    ...scrollRevealoption,
    origin: "1500",
 });