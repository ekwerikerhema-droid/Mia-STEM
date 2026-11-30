// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    navItems.forEach((item) => {

        item.addEventListener("click", () => {

            navLinks.classList.remove("open");
            menuToggle.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });

}


// ==============================
// SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach((element, index) => {

        // Give cards a small staggered animation

        if (element.classList.contains("field-card")) {

            element.style.transitionDelay =
                `${(index % 4) * 100}ms`;

        }

        revealObserver.observe(element);

    });

} else {

    // Display elements if the browser does not support the observer

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

}


// ==============================
// FOOTER YEAR
// ==============================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// ==============================
// WHATSAPP CONTACT FORM
// ==============================

// Replace this with YOUR WhatsApp number.
// Use the international format without +, spaces, or dashes.

const OWNER_WHATSAPP = "2349127829160";

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        // Check that the required fields are completed

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        // Collect the information entered by the visitor

        const formData = new FormData(contactForm);

        const name = formData.get("name");
        const email = formData.get("email");
        const interest = formData.get("interest");
        const message = formData.get("message");
        const visitorWhatsApp =
            document.getElementById("whatsapp").value;

        // Prepare the message for your WhatsApp

        const whatsappMessage =

            "NEW MIA STEM REGISTRATION\n\n" +

            "Name: " + name + "\n" +

            "Email: " + email + "\n" +

            "Area of Interest: " + interest + "\n" +

            "WhatsApp Number: " + visitorWhatsApp + "\n\n" +

            "Message:\n" + message;

        // Create the WhatsApp link

        const whatsappURL =

            "https://wa.me/" + OWNER_WHATSAPP +

            "?text=" + encodeURIComponent(whatsappMessage);

        // Open WhatsApp with the completed message

        const whatsappWindow = window.open(
            whatsappURL,
            "_blank"
        );

        // If the browser blocks the new window, use the current tab

        if (!whatsappWindow) {

            window.location.href = whatsappURL;

        }

        // Display a status message on the website

        formStatus.textContent =
            "Your registration details are ready in WhatsApp. " +
            "Please tap Send to complete your submission.";

    });

}