/* =========================================
   KRUSHNA ANDHALE PORTFOLIO - JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const menuButton = document.querySelector("#menu-icon");
    const navbar = document.querySelector("#navbar");
    const navLinks = document.querySelectorAll(".navbar a");
    const sections = document.querySelectorAll("main section[id]");

    // Mobile navigation
    function setMenuState(isOpen) {
        if (!menuButton || !navbar) return;

        navbar.classList.toggle("active", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        const icon = menuButton.querySelector("i");
        if (icon) {
            icon.classList.toggle("fa-bars", !isOpen);
            icon.classList.toggle("fa-xmark", isOpen);
        }
    }

    if (menuButton && navbar) {
        menuButton.addEventListener("click", () => {
            const isOpen = navbar.classList.contains("active");
            setMenuState(!isOpen);
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => setMenuState(false));
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                setMenuState(false);
            }
        });

        document.addEventListener("click", (event) => {
            const clickedInsideMenu =
                navbar.contains(event.target) || menuButton.contains(event.target);

            if (!clickedInsideMenu && navbar.classList.contains("active")) {
                setMenuState(false);
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 950) {
                setMenuState(false);
            }
        });
    }

    // Active navigation link on scroll
    function updateActiveNavigation() {
        if (!sections.length || !navLinks.length) return;

        const marker = window.scrollY + 180;
        let activeId = sections[0].id;

        sections.forEach((section) => {
            if (section.offsetTop <= marker) {
                activeId = section.id;
            }
        });

        navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    let scrollTicking = false;

    window.addEventListener("scroll", () => {
        if (!scrollTicking) {
            window.requestAnimationFrame(() => {
                updateActiveNavigation();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    }, { passive: true });

    window.addEventListener("load", updateActiveNavigation);
    updateActiveNavigation();

    // One scroll-reveal observer for all animated cards
    const animatedElements = document.querySelectorAll(
        ".about-container, .skill-card, .timeline-item, " +
        ".experience-box, .project-card, .certificate-card, .contact-card"
    );

    const reduceMotion = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        });

        animatedElements.forEach((element, index) => {
            element.classList.add("site-animate");
            element.style.transitionDelay = `${(index % 4) * 80}ms`;
            revealObserver.observe(element);
        });
    } else {
        animatedElements.forEach((element) => {
            element.classList.add("visible");
        });
    }

    // Automatic copyright year
    const yearElement = document.querySelector("#current-year");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    console.log("Krushna Andhale Portfolio Loaded Successfully.");
});
