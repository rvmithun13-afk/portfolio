/* =========================================================
   F1 LUXURY PORTFOLIO - JS ENGINE
   Part 1: Core Interactions & Animations
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* ================= LOADER ================= */

    const loader = document.querySelector(".loader");

    window.addEventListener("load", function () {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }, 2000);
    });


    /* ================= TYPING EFFECT ================= */

    const typingElement = document.querySelector(".typing-text");

    const roles = [
        "Performance Web Engineer",
        "Luxury UI Architect",
        "Full Stack Developer",
        "Speed Optimized Designer"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {

        let currentRole = roles[roleIndex];
        let displayedText = currentRole.substring(0, charIndex);

        typingElement.textContent = displayedText;

        if (!isDeleting && charIndex < currentRole.length) {
            charIndex++;
            setTimeout(typeEffect, 80);
        }
        else if (isDeleting && charIndex > 0) {
            charIndex--;
            setTimeout(typeEffect, 50);
        }
        else {
            isDeleting = !isDeleting;

            if (!isDeleting) {
                roleIndex = (roleIndex + 1) % roles.length;
            }

            setTimeout(typeEffect, 1000);
        }
    }

    typeEffect();


    /* ================= CUSTOM CURSOR ================= */

    const cursor = document.querySelector(".cursor");

    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    });

    document.querySelectorAll("a, button").forEach(el => {
        el.addEventListener("mouseenter", () => {
            cursor.style.transform = "scale(2)";
            cursor.style.background = "rgba(212,175,55,0.2)";
        });

        el.addEventListener("mouseleave", () => {
            cursor.style.transform = "scale(1)";
            cursor.style.background = "transparent";
        });
    });


    /* ================= NAVBAR SCROLL EFFECT ================= */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.background = "rgba(0,0,0,0.95)";
            navbar.style.boxShadow = "0 5px 20px rgba(212,175,55,0.2)";
        } else {
            navbar.style.background = "rgba(0,0,0,0.7)";
            navbar.style.boxShadow = "none";
        }
    });


    /* ================= MOBILE MENU ================= */

   

    /* ================= SCROLL REVEAL ================= */

    const revealElements = document.querySelectorAll(".stat-card, .hero-content");

    function revealOnScroll() {
        let windowHeight = window.innerHeight;

        revealElements.forEach(el => {
            let elementTop = el.getBoundingClientRect().top;

            if (elementTop < windowHeight - 100) {
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
            }
        });
    }

    revealElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(50px)";
        el.style.transition = "all 0.8s ease";
    });

    window.addEventListener("scroll", revealOnScroll);


    /* ================= STATS COUNTER ================= */

    const statNumbers = document.querySelectorAll(".stat-card h2");

    function animateCounter() {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.innerText);
            let count = 0;
            const increment = target / 100;

            function updateCounter() {
                count += increment;

                if (count < target) {
                    stat.innerText = Math.ceil(count) + "+";
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.innerText = target + "+";
                }
            }

            updateCounter();
        });
    }

    let statsTriggered = false;

    window.addEventListener("scroll", () => {
        const statsSection = document.querySelector(".stats");
        const position = statsSection.getBoundingClientRect().top;

        if (position < window.innerHeight && !statsTriggered) {
            animateCounter();
            statsTriggered = true;
        }
    });


    /* ================= PAGE TRANSITION EFFECT ================= */

    document.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function (e) {

            if (link.hostname === window.location.hostname) {
                e.preventDefault();
                let destination = link.href;

                document.body.style.opacity = "0";
                document.body.style.transition = "opacity 0.5s ease";

                setTimeout(() => {
                    window.location = destination;
                }, 500);
            }
        });
    });

});





/* =========================================================
   F1 LUXURY ENGINE – PART 2
   Advanced Performance Animations
========================================================= */


/* ================= PARTICLE RACING BACKGROUND ================= */

const particleContainer = document.createElement("div");
particleContainer.classList.add("particles");
document.body.appendChild(particleContainer);

for (let i = 0; i < 40; i++) {
    let particle = document.createElement("div");
    particle.classList.add("particle");
    particle.style.left = Math.random() * 100 + "vw";
    particle.style.animationDuration = 2 + Math.random() * 3 + "s";
    particleContainer.appendChild(particle);
}


/* ================= 3D TILT EFFECT ================= */

document.querySelectorAll(".stat-card").forEach(card => {

    card.addEventListener("mousemove", (e) => {

        let rect = card.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;

        let centerX = rect.width / 2;
        let centerY = rect.height / 2;

        let rotateX = -(y - centerY) / 15;
        let rotateY = (x - centerX) / 15;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            scale(1.05)
        `;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = `
            perspective(1000px)
            rotateX(0)
            rotateY(0)
            scale(1)
        `;
    });
});


/* ================= PARALLAX EFFECT ================= */

window.addEventListener("scroll", () => {

    const scrollY = window.scrollY;

    document.querySelector(".hero-overlay").style.transform =
        `translateY(${scrollY * 0.3}px)`;

    document.querySelector(".racing-line").style.transform =
        `translateX(${scrollY * 0.5}px)`;
});


/* ================= SCROLL SPEED BLUR ================= */

let lastScroll = 0;

window.addEventListener("scroll", () => {

    let currentScroll = window.scrollY;
    let diff = Math.abs(currentScroll - lastScroll);

    document.body.style.filter = `blur(${diff * 0.02}px)`;

    setTimeout(() => {
        document.body.style.filter = "blur(0px)";
    }, 50);

    lastScroll = currentScroll;
});


/* ================= GOLD GLOW PULSE ================= */

function glowPulse() {
    document.querySelectorAll(".hero-title span").forEach(el => {
        el.style.textShadow = `
            0 0 10px #FFD700,
            0 0 20px #FFD700,
            0 0 30px #D4AF37
        `;
    });

    setTimeout(() => {
        document.querySelectorAll(".hero-title span").forEach(el => {
            el.style.textShadow = "0 0 10px #D4AF37";
        });
    }, 1000);
}

setInterval(glowPulse, 3000);


/* ================= MOUSE SPEED EFFECT ================= */

let lastMouseX = 0;
let lastMouseY = 0;

document.addEventListener("mousemove", (e) => {

    let speedX = Math.abs(e.clientX - lastMouseX);
    let speedY = Math.abs(e.clientY - lastMouseY);

    let speed = speedX + speedY;

    document.querySelector(".cursor").style.boxShadow =
        `0 0 ${speed / 2}px #FFD700`;

    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
});


/* ================= F1 SPEEDOMETER ANIMATION ================= */

const speedometer = document.createElement("div");
speedometer.classList.add("speedometer");
document.body.appendChild(speedometer);

let speed = 0;

function increaseSpeed() {

    if (speed < 320) {
        speed += 2;
        speedometer.innerText = speed + " KM/H";
    }

    requestAnimationFrame(increaseSpeed);
}

increaseSpeed();


/* ================= SECTION ENTRANCE PHYSICS ================= */

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.style.transform = "translateY(0)";
            entry.target.style.opacity = "1";
        }

    });

}, { threshold: 0.2 });

sections.forEach(section => {
    section.style.transform = "translateY(100px)";
    section.style.opacity = "0";
    section.style.transition = "all 1s ease";
    observer.observe(section);
});



/* ================= SKILL GAUGE ANIMATION ================= */

const gauges = document.querySelectorAll(".gauge");

function animateGauges() {
    gauges.forEach(gauge => {
        let percent = gauge.getAttribute("data-percent");
        let circle = gauge.querySelector(".progress");
        let radius = circle.r.baseVal.value;
        let circumference = 2 * Math.PI * radius;

        circle.style.strokeDasharray = circumference;
        circle.style.strokeDashoffset =
            circumference - (percent / 100) * circumference;
    });
}

window.addEventListener("load", animateGauges);


/* ================= SPEED BAR ANIMATION ================= */

const bars = document.querySelectorAll(".bar-fill");

function animateBars() {
    bars.forEach(bar => {
        bar.style.width = bar.getAttribute("data-width");
    });
}

window.addEventListener("load", animateBars);


/* ================= CONTACT FORM SUBMIT EFFECT ================= */

const form = document.querySelector(".f1-form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const button = document.querySelector(".f1-btn");
        button.innerText = "Transmitting...";
        button.style.background = "#fff";

        setTimeout(() => {
            button.innerText = "Message Sent ✔";
            button.style.background = "#FFD700";
        }, 2000);
    });
}


/* ================= CERTIFICATE MODAL ================= */

const certCards = document.querySelectorAll(".cert-card");
const modal = document.querySelector(".cert-modal");
const modalTitle = document.querySelector(".modal-title");
const closeModal = document.querySelector(".close-modal");

if (certCards.length > 0) {

    certCards.forEach(card => {
        card.addEventListener("click", () => {
            modal.style.display = "flex";
            modalTitle.innerText = card.getAttribute("data-cert");
        });
    });

    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });
}


/* ================= THEME TOGGLE ================= */

const toggle = document.querySelector(".theme-toggle");

if (toggle) {
    toggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
    });
}



/* ================= MOBILE MENU FIX ================= */

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        hamburger.classList.toggle("active");
    });
}

/* Close menu when clicking link (mobile) */
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
    });
});
