const toggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach((item)=>{
    item.addEventListener(("click"),()=>{
        navMenu.classList.remove('active');
    })
});
toggle.addEventListener("click", ()=>{
    navMenu.classList.toggle("active");
})
