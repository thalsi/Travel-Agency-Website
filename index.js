const mobileMenuBtn = document.getElementById("mobileMenuButton");
const mobileMenu = document.getElementById("mobileMenu");

mobileMenuBtn.addEventListener("click",()=>{

    mobileMenu.classList.toggle("active");

     const icon = mobileMenuBtn.querySelector("i");

    if (mobileMenu.classList.contains("active")) {
        icon.setAttribute("data-lucide", "x");
    } else {
        icon.setAttribute("data-lucide", "menu");
    }

    lucide.createIcons();
});