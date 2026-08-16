/* =========================================================
   HIMANSHU.DEV — MAIN JAVASCRIPT
   ========================================================= */


/* ================= ELEMENTS ================= */

const body = document.body;

const themeToggle = document.getElementById("themeToggle");

const menuToggle = document.getElementById("menuToggle");

const mobileMenu = document.getElementById("mobileMenu");

const header = document.querySelector(".header");

const navLinks = document.querySelectorAll(".nav-link");

const sections = document.querySelectorAll("section");

const mobileLinks = document.querySelectorAll(".mobile-menu a");


/* =========================================================
   DARK / LIGHT MODE
   ========================================================= */

function setThemeIcon() {

    const icon = themeToggle.querySelector("i");

    if (body.classList.contains("dark-mode")) {

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

    } else {

        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");
    }
}


/* Load saved theme */

const savedTheme = localStorage.getItem("himanshu-theme");

if (savedTheme === "dark") {

    body.classList.add("dark-mode");

}

setThemeIcon();


/* Toggle theme */

themeToggle.addEventListener("click", () => {

    body.classList.toggle("dark-mode");

    const currentTheme =
        body.classList.contains("dark-mode")
            ? "dark"
            : "light";

    localStorage.setItem(
        "himanshu-theme",
        currentTheme
    );

    setThemeIcon();

});


/* =========================================================
   MOBILE MENU
   ========================================================= */

menuToggle.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (mobileMenu.classList.contains("active")) {

        icon.classList.remove("fa-bars");

        icon.classList.add("fa-xmark");

    } else {

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    }

});


/* Close mobile menu after clicking */

mobileLinks.forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

    });

});


/* =========================================================
   HEADER SCROLL EFFECT
   ========================================================= */

function handleHeader() {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", handleHeader);

handleHeader();


/* =========================================================
   SCROLL REVEAL ANIMATIONS
   ========================================================= */


/* Elements that will animate */

const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".about-text, " +
    ".about-info, " +
    ".skill-card, " +
    ".project-item, " +
    ".timeline-item, " +
    ".contact-details"
);


/* Add reveal class */

revealElements.forEach(element => {

    element.classList.add("reveal");

});


/* Intersection Observer */

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


/* Observe elements */

revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================================================
   STAGGERED SKILL ANIMATION
   ========================================================= */

const skillCards =
    document.querySelectorAll(".skill-card");


skillCards.forEach((card, index) => {

    card.style.transitionDelay =
        `${index * 80}ms`;

});


/* =========================================================
   STAGGERED PROJECT ANIMATION
   ========================================================= */

const projectItems =
    document.querySelectorAll(".project-item");


projectItems.forEach((project, index) => {

    project.style.transitionDelay =
        `${index * 120}ms`;

});


/* =========================================================
   ACTIVE NAVIGATION
   ========================================================= */

function updateActiveNav() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 180;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        const href =
            link.getAttribute("href");

        if (href === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNav
);

updateActiveNav();


/* =========================================================
   BACK TO TOP
   ========================================================= */

const backTop =
    document.querySelector(".back-top");


if (backTop) {

    backTop.addEventListener("click", event => {

        event.preventDefault();

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


/* =========================================================
   HERO LOAD ANIMATION
   ========================================================= */

window.addEventListener("load", () => {

    const heroContent =
        document.querySelector(".hero-content");

    const heroImage =
        document.querySelector(".hero-image-wrapper");


    if (heroContent) {

        heroContent.classList.add("hero-loaded");

    }


    if (heroImage) {

        heroImage.classList.add("hero-loaded");

    }

});


/* =========================================================
   CURSOR EFFECT
   ========================================================= */

const cursor =
    document.createElement("div");

cursor.classList.add("custom-cursor");

document.body.appendChild(cursor);


document.addEventListener("mousemove", event => {

    cursor.style.left =
        `${event.clientX}px`;

    cursor.style.top =
        `${event.clientY}px`;

});


/* Cursor hover effect */

const interactiveElements =
    document.querySelectorAll(
        "a, button, .skill-card, .project-item"
    );


interactiveElements.forEach(element => {

    element.addEventListener(
        "mouseenter",
        () => {

            cursor.classList.add("cursor-hover");

        }
    );


    element.addEventListener(
        "mouseleave",
        () => {

            cursor.classList.remove("cursor-hover");

        }
    );

});


/* =========================================================
   PREVENT HASH JUMP / SMOOTH ANCHOR
   ========================================================= */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(anchor => {

    anchor.addEventListener("click", function(event) {

        const targetId =
            this.getAttribute("href");

        if (
            targetId === "#" ||
            targetId === ""
        ) {
            return;
        }

        const target =
            document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================================================
   CONSOLE MESSAGE
   ========================================================= */

console.log(
    "Himanshu.dev — Portfolio loaded successfully 🚀"
);
