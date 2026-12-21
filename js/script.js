// HOTEL MARIA - shared interactions
const menuToggle = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {
    menuToggle.addEventListener("click", function () {
        navbar.classList.toggle("show");
    });

    navbar.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navbar.classList.remove("show");
        });
    });
}

const counters = document.querySelectorAll(".counter");

if ("IntersectionObserver" in window && counters.length) {
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = Number(counter.dataset.target) || 0;
                let current = 0;
                const increment = Math.max(1, Math.ceil(target / 80));
                const timer = setInterval(function() {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    counter.textContent = current;
                }, 25);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(function(counter) {
        observer.observe(counter);
    });
}

const roomButtons = document.querySelectorAll(".image-view");
const lightbox = document.getElementById("roomLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.querySelector(".lightbox-close");

if (lightbox && lightboxImage) {
    roomButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            const image = button.parentElement ? button.parentElement.querySelector("img") : null;
            if (image) {
                lightboxImage.src = image.src;
                lightbox.classList.add("active");
            }
        });
    });

    if (closeLightbox) {
        closeLightbox.addEventListener("click", function() {
            lightbox.classList.remove("active");
        });
    }

    lightbox.addEventListener("click", function(event) {
        if (event.target === lightbox) {
            lightbox.classList.remove("active");
        }
    });

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            lightbox.classList.remove("active");
        }
    });
}
