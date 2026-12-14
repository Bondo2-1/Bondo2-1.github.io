const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const entrances = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    entrances.unobserve(target);
    if (!reduced.matches && !target.matches(":focus-within")) {
      const entrance = target.animate([{ opacity: .55, transform: "translateY(18px)" }, { opacity: 1, transform: "none" }],
        { duration: 800, easing: "cubic-bezier(.2,.65,.3,1)" });
      target.addEventListener("focusin", () => entrance.cancel(), { once: true });
    }
  }
});
document.querySelectorAll(".section-heading, .experience-row, .about-grid, .skills-grid, #contact-title").forEach(el => entrances.observe(el));
