document.addEventListener("DOMContentLoaded", function () {

    // ================= SCREENSHOT SLIDESHOW =================

    const slides = document.querySelectorAll(".details-slideshow .slide");
    let current = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === index);
        });
    }

    function startAutoSlide() {
        slideInterval = setInterval(() => {
            current = (current + 1) % slides.length;
            showSlide(current);
        }, 3000);
    }

    function resetAutoSlide() {
        clearInterval(slideInterval);
        startAutoSlide();
    }

    if (slides.length > 0) {
        showSlide(current);
        startAutoSlide();

        const slideshow = document.querySelector(".details-slideshow");

        slideshow.addEventListener("click", () => {
            current = (current + 1) % slides.length;
            showSlide(current);
            resetAutoSlide();
        });
    }

    // ================= SMOOTH SCROLL =================

    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const target = document.getElementById(this.getAttribute("href").slice(1));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // ================= ART SLIDER =================
    // One item: the arrows are hidden. More items: the arrows move the track.

    const artContainer = document.querySelector(".art-container");
    const artTrack = document.querySelector(".art-track");
    if (artContainer && artTrack) {
        const items = artTrack.querySelectorAll(".art-item");
        let artIndex = 0;
        const go = (dir) => {
            artIndex = (artIndex + dir + items.length) % items.length;
            artTrack.style.transform = "translateX(" + (-100 * artIndex) + "%)";
        };
        if (items.length <= 1) {
            artContainer.classList.add("single");
        } else {
            document.getElementById("artPrev").addEventListener("click", () => go(-1));
            document.getElementById("artNext").addEventListener("click", () => go(1));
        }
    }

    // ================= POSTER MODAL =================
    // The full-size poster is downloaded only when the modal is opened the first time.

    const modal = document.getElementById("posterModal");
    const posters = document.querySelectorAll(".art-section .trailer-poster");

    if (modal && posters.length) {
        const modalImg = modal.querySelector("img");

        const open = (poster) => {
            const full = poster.getAttribute("data-full");
            if (full && modalImg.getAttribute("src") !== full) modalImg.setAttribute("src", full);
            modalImg.setAttribute("alt", poster.querySelector("img").getAttribute("alt"));
            modal.classList.add("active");
            document.body.style.overflow = "hidden";
        };
        const close = () => {
            modal.classList.remove("active");
            document.body.style.overflow = "";
        };

        posters.forEach((poster) => {
            poster.addEventListener("click", () => open(poster));
            poster.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(poster); }
            });
        });
        modal.addEventListener("click", close);
        document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    }

    // ================= TRAILER =================
    // Visitors who ask for less motion get a still frame; the controls start it.

    const video = document.querySelector(".gameplay-video video");
    if (video && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        video.removeAttribute("autoplay");
        video.pause();
    }
});
