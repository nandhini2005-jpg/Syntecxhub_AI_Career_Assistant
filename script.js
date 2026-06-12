// Mobile Menu Toggle

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior: "smooth"
        });

        navLinks.classList.remove("active");
    });
});

// Scroll Animation

const sections = document.querySelectorAll(
    ".feature-card, .about, .contact-item, .glass-card"
);

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < window.innerHeight - 100){

            section.style.opacity = "1";
            section.style.transform = "translateY(0)";

        }

    });

});

// Initial Style

sections.forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 0.8s ease";

});

// Navbar Background Change On Scroll

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if(window.scrollY > 50){

        nav.style.background = "rgba(8,28,21,0.95)";
        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,0.2)";

    }
    else{

        nav.style.background = "rgba(255,255,255,0.05)";
        nav.style.boxShadow = "none";

    }

});

// Button Pulse Animation

const primaryBtn = document.querySelector(".primary-btn");

setInterval(() => {

    primaryBtn.classList.add("pulse");

    setTimeout(() => {
        primaryBtn.classList.remove("pulse");
    }, 1000);

}, 3000);