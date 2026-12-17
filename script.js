function toggleMenu() {

    document.getElementById("navigation")
    .classList.toggle("show");

}


function closeMenu() {

    document.getElementById("navigation")
    .classList.remove("show");

}


document.getElementById("year").textContent =
new Date().getFullYear();