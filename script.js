
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("open");
        });

        mainNav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                mainNav.classList.remove("open");
            });
        });
    }


    // GALLERY
    const galleryImage = document.getElementById("galleryImage");
    const galleryCaption = document.getElementById("galleryCaption");
    const galleryCounter = document.getElementById("galleryCounter");

    const prevButton = document.getElementById("prevGallery");
    const nextButton = document.getElementById("nextGallery");

    const photos = [
        {
            src: "images/paris_01.jpg",
            caption: "Η πόλη του φωτός"
        },
        {
            src: "images/paris_03.jpg",
            caption: "Οι όμορφοι δρόμοι του Παρισιού"
        },
        {
            src: "images/paris_02.jpg",
            caption: "Ο Πύργος του Άιφελ"
        },
        {
            src: "images/paris_05.jpg",
            caption: "Η παριζιάνικη ατμόσφαιρα"
        },
        {
            src: "images/paris_04.jpg",
            caption: "Μια ξεχωριστή στιγμή στο Παρίσι"
        }
    ];

    let currentPhoto = 0;

    function showPhoto(index) {

        currentPhoto = (index + photos.length) % photos.length;

        galleryImage.style.opacity = "0";

        setTimeout(function () {

            galleryImage.src = photos[currentPhoto].src;
            galleryImage.alt = photos[currentPhoto].caption;

            galleryCaption.textContent = photos[currentPhoto].caption;

            galleryCounter.textContent =
                String(currentPhoto + 1).padStart(2, "0") +
                " / " +
                String(photos.length).padStart(2, "0");

            galleryImage.style.opacity = "1";

        }, 180);
    }

    if (galleryImage && galleryCaption && prevButton && nextButton) {

        prevButton.addEventListener("click", function () {
            showPhoto(currentPhoto - 1);
        });

        nextButton.addEventListener("click", function () {
            showPhoto(currentPhoto + 1);
        });

        showPhoto(0);
    }


    // BACK TO TOP
    const toTop = document.getElementById("toTop");

    if (toTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 400) {
                toTop.classList.add("visible");
            } else {
                toTop.classList.remove("visible");
            }

        });

        toTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // REVEAL ANIMATION
    const revealElements = document.querySelectorAll(
        ".section-kicker, .section-heading, .landmark-card, .hotel-card, .flavour-card, .fashion-copy, .gallery"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {
            element.classList.add("reveal");
            observer.observe(element);
        });

    } else {
        revealElements.forEach(function (element) {
            element.classList.add("in-view");
        });
    }

});
