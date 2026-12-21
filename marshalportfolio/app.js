
/* =========================================
   MARSHAL PFIDZE - PORTFOLIO
   Main JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. PRELOADER
    // =====================================

    const preloader = document.getElementById("preloader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            preloader?.classList.add("loaded");
        }, 500);
    });

    // Fallback in case the load event has already fired
    setTimeout(() => {
        preloader?.classList.add("loaded");
    }, 2500);


    // =====================================
    // 2. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navigationLinks = document.querySelectorAll(".nav-link");

    function closeMenu() {
        navLinks?.classList.remove("open");
        document.body.classList.remove("menu-open");

        menuToggle?.setAttribute("aria-expanded", "false");
        menuToggle?.setAttribute("aria-label", "Open navigation");
    }

    menuToggle?.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        document.body.classList.toggle("menu-open", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    navigationLinks.forEach(link => {

        link.addEventListener("click", () => {
            closeMenu();
        });

    });

    document.addEventListener("click", event => {

        if (
            navLinks?.classList.contains("open") &&
            !navLinks.contains(event.target) &&
            !menuToggle?.contains(event.target)
        ) {
            closeMenu();
        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    // =====================================
    // 3. HEADER SCROLL EFFECT
    // =====================================

    const header = document.getElementById("header");

    function updateHeader() {

        if (window.scrollY > 40) {
            header?.classList.add("scrolled");
        } else {
            header?.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    // =====================================
    // 4. SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // =====================================
    // 5. ACTIVE NAVIGATION ON SCROLL
    // =====================================

    const sections = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const currentId = entry.target.id;

                        navigationLinks.forEach(link => {

                            const target = link.getAttribute("href");

                            link.classList.toggle(
                                "active",
                                target === `#${currentId}`
                            );

                        });

                    }

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    // =====================================
    // 6. PROJECT FILTER SYSTEM
    // =====================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedFilter = button.dataset.filter;

            // Update selected button
            filterButtons.forEach(btn => {
                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            // Filter projects
            projectCards.forEach(card => {

                const categories = card.dataset.category
                    .split(" ");

                const shouldShow =
                    selectedFilter === "all" ||
                    categories.includes(selectedFilter);

                card.classList.toggle("hidden", !shouldShow);

            });

        });

    });


    // =====================================
    // 7. CONTACT FORM
    // =====================================

    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    contactForm?.addEventListener("submit", event => {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {

            formStatus.textContent = "Please complete all fields.";
            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formStatus.textContent = "Please enter a valid email address.";
            return;

        }

        const recipient = "marshalpfidze@gmail.com";

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(
            `Hello Marshal,

Name: ${name}
Email: ${email}

Message:
${message}

Sent from your portfolio website.`
        );

        const mailtoLink =
            `mailto:${recipient}?subject=${emailSubject}&body=${emailBody}`;

        formStatus.textContent =
            "Opening your email application to send the message...";

        window.location.href = mailtoLink;

    });


    // =====================================
    // 8. AUTOMATIC COPYRIGHT YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    // =====================================
    // 9. SMOOTH SCROLL FOR INTERNAL LINKS
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth",
                block: "start"
            });

        });

    });


    // =====================================
    // 10. CONSOLE MESSAGE
    // =====================================

    console.log(
        "%c Marshal Pfidze Portfolio ",
        "background:#12304A;color:white;padding:10px;font-size:15px;font-weight:bold;"
    );

    console.log(
        "Digital Marketer | Web Developer"
    );

});
