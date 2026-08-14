/* =========================================================
   MUHAMMED MUJAID K — PORTFOLIO INTERACTIONS
   Scroll-spy for the trace rail + nav links, and a light
   reveal-on-scroll for cards. Everything here is functional,
   not decorative — it reflects real scroll position.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const sections = ["about", "skills", "projects", "education", "contact"]
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    const traceDots = document.querySelectorAll(".trace-dot");
    const navLinks = document.querySelectorAll(".nav-links a");

    const setActive = (id) => {
        traceDots.forEach((dot) => {
            dot.classList.toggle("is-active", dot.dataset.target === id);
        });

        navLinks.forEach((link) => {
            const href = link.getAttribute("href") || "";
            link.classList.toggle("is-active", href === `#${id}`);
        });
    };

    if ("IntersectionObserver" in window && sections.length) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                });
            },
            {
                rootMargin: "-45% 0px -45% 0px",
                threshold: 0,
            }
        );

        sections.forEach((section) => observer.observe(section));
    }

    /* Reveal cards as they enter the viewport */
    const revealTargets = document.querySelectorAll(
        ".skill-card, .project-card, .cert-card, .timeline-item, .project-featured"
    );

    if ("IntersectionObserver" in window && revealTargets.length) {
        revealTargets.forEach((el) => el.classList.add("reveal"));

        const revealObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("reveal-in");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealTargets.forEach((el) => revealObserver.observe(el));
    }
});
