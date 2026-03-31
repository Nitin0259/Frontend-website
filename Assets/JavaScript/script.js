
// Timer section
const weddingDate = new Date("December 25, 2026 00:00:00").getTime();

const timer = setInterval(function () {

    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days.toString().padStart(2, '0');
    document.getElementById("hours").innerHTML = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerHTML = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerHTML = seconds.toString().padStart(2, '0');

    if (distance < 0) {
        clearInterval(timer);
        document.querySelector(".countdown").innerHTML = "We're Married!";
    }

}, 1000);

document.addEventListener("DOMContentLoaded", function () {

    const hamburger = document.querySelector(".hamburger");
    const mobileMenu = document.querySelector(".mobile-menu");
    const closeBtn = document.querySelector(".close-btn");
    const overlay = document.querySelector(".menu-overlay");

    // open
    if (hamburger) {
        hamburger.addEventListener("click", () => {
            mobileMenu.classList.add("active");
            overlay.style.display = "block";
        });
    }

    // close
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
            overlay.style.display = "none";
        });
    }

    // overlay click
    if (overlay) {
        overlay.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
            overlay.style.display = "none";
        });
    }

    document.querySelectorAll(".menu-dropdowns").forEach(icon => {
        icon.addEventListener("click", function (e) {

            e.stopPropagation();

            let parent = this.closest(".side_menu-dropdown");

            document.querySelectorAll(".side_menu-dropdown").forEach(item => {
                if (item !== parent) item.classList.remove("active");
            });

            parent.classList.toggle("active");
        });
    });

});