const menuButton = document.querySelector(".menu-button");
const menuImg = menuButton.querySelector("img");
const nav = document.querySelector(".menu-nav");

menuButton.addEventListener("click",toggleMenu);

function toggleMenu( ) {
    

    nav.classList.toggle("is-open")
    menuButton.classList.toggle("is-open");

    const isOpen = nav.classList.contains("is-open");

    console.log("Menu geopend:", isOpen);
    console.log("Menu inert:", nav.inert);

    nav.inert = !isOpen;
    menuButton.setAttribute("aria-expanded", isOpen);

    if (isOpen) {
        menuImg.alt = "Menu sluiten";
    } else {
        menuImg.alt = "Menu openen";
    }
};
