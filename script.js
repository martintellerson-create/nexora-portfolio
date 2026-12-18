/* =====================================
   NEXORA - PERSONAL PORTFOLIO
   JAVASCRIPT FUNCTIONALITY
===================================== */

// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});

// Close mobile menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});
//Close menu when clicking outside
document.addEventListener("click",function(event) {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if(!clickedInsideMenu && !clickedToggle) {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded","false");

    }

});

//Close menu using Escape key
document.addEventListener("keydown",function(event) {

    if(event.key ==="Escape") {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";
        
        menuToggle.setAttribute("aria-expanded","false");

    }

});


// 2. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .project-card, .service-card, .contact-content"
);

revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(30px)";

    element.style.transition = "opacity 0.7s ease, transform 0.7s ease";

});

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {

    revealObserver.observe(element);

});


// 3. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {
            alert("Please complete all fields.");
            return;
        }

        const whatsappNumber = "254796572071";

        const whatsappMessage =
            `Hello Martin!\n\n` +
            `Name: ${name}\n` +
            `Email: ${email}\n` +
            `Subject: ${subject}\n\n` +
            `Message: ${message}`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank");
        contactForm.reset();
    });
}


// 4. DYNAMIC COPYRIGHT YEAR

const footerText = document.querySelector(".footer-content p:last-child");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} NEXORA. All rights reserved.`;

}


// 5. NAVIGATION ACTIVE STATE

const sections = document.querySelectorAll("section[id]");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === `#${currentSection}`) {

            link.classList.add("active-link");

        }

    });

});

/* =================================
   ANIMATED SKILL PROGRESS BARS
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const skillSection = document.querySelector("#skills");

    const skillBars = document.querySelectorAll(
        ".skill-progress"
    );

    if (!skillSection || skillBars.length === 0) {
        console.error("Skills section or skill bars not found.");
        return;
    }

    const skillObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    skillBars.forEach(function (bar) {

                        const targetWidth = bar.getAttribute("data-width");

                        bar.style.width = targetWidth;

                    });

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    skillObserver.observe(skillSection);

});

// =================================
// SCROLL PROGRESS & BACK TO TOP
// =================================

const scrollProgress = document.getElementById("scroll-progress");
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {

    const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

    const progress =
    scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

   if (scrollProgress) {
    scrollProgress.style.width = progress +"%";
   } 

    if (backToTop) {
     backToTop.classList.toggle("show", window.scrollY > 300);
    
   }
});

if (backToTop) {
    backToTop.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior:"smooth"
        });
    });
}