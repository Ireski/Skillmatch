let html = document.documentElement;
let logo = document.querySelector("#logo33")
let moon = document.querySelector("#moon")
let globe = document.querySelector("#icon-1")
let pen = document.querySelector("#icon-2")
let chip = document.querySelector("#icon-3")
let footLogo = document.querySelector("#foot-logo")

function theme(){
    html.classList.toggle('dark')
    if(html.classList == 'dark'){
        logo.setAttribute("src", "images/whitelogo.png");
        footLogo.setAttribute("src", "images/logo1.png");
        moon.innerHTML = `<i class="fa-solid fa-sun text-[30px] text-white"></i>`;
        globe.setAttribute("src", "images/whiteglobe.png");
        pen.setAttribute("src", "images/whitepen.png");
        chip.setAttribute("src", "images/whitechip.png");
    }else{
        logo.setAttribute("src", "images/logo1.png");
        footLogo.setAttribute("src", "images/whitelogo.png");
        moon.innerHTML = `<i class="fa-solid fa-moon text-[30px] text-slate-900"></i>`;
        globe.setAttribute("src", "images/globeicon.svg");
        pen.setAttribute("src", "images/penicon.svg");
        chip.setAttribute("src", "images/chipicon.svg");
    }
}

let menu = document.querySelector("#menu");
let menuIcon = document.querySelector("#menu-icon");
let mobileMenu = document.querySelector("#mobile-menu");
menu.addEventListener("click", () => {
    mobileMenu.classList.toggle("slide");
    menuIcon.classList.toggle("fa-bars")
    menuIcon.classList.toggle("fa-x")
})