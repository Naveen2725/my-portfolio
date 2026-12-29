
// GET NAVIGATION ELEMENTS

let menuBtn = document.getElementById("menuBtn");

let navbar = document.getElementById("navbar");


// MOBILE MENU

menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("show");

});


// CLOSE MENU AFTER CLICKING A LINK

let navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("show");

    });

});


// CURRENT YEAR

let year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// CONSOLE MESSAGE

console.log("Welcome to Naveen's Portfolio!");

