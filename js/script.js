document.addEventListener("DOMContentLoaded", () => {
    // ======== Hamburger Menu Toggle ========
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-links a");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navLinks.classList.toggle("active");
            // Prevent body scroll when menu is open
            document.body.style.overflow = navLinks.classList.contains("active") ? "hidden" : "";
        });

        // Close menu when clicking a link
        navItems.forEach(item => {
            item.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navLinks.classList.remove("active");
                document.body.style.overflow = "";
            });
        });
    }

    // ======== Scroll Fade-In Animation ========
    const fadeElements = document.querySelectorAll(".fade-in");

    // Configure Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: "0px 0px -100px 0px", // Trigger slightly before the item comes into full view
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add visible class to trigger transition
                entry.target.classList.add("visible");
                // Stop observing once animated to keep it visible
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial check for elements already in viewport on load, and observe others
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            // Already in view, small delay for visual effect
            setTimeout(() => {
                el.classList.add("visible");
            }, 100);
        } else {
            // Observe for scroll
            observer.observe(el);
        }
    });
});
