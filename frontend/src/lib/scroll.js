// One scroll engine for the whole site. Everything (nav, CTAs, terminal, back-to-top) goes through here
// so Lenis and the browser never fight each other.
import Lenis from "lenis";

let lenis = null;
const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initScroll() {
    if (prefersReduced()) return () => {};
    lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo-out: fast start, long soft landing
        smoothWheel: true,
    });
    let id;
    const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); lenis = null; };
}

export function scrollToId(id) {
    if (id === "top") return scrollToTop();
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { duration: 1.4 });
    else el.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth" });
}

export function scrollToTop() {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: prefersReduced() ? "auto" : "smooth" });
}

// Used while the preloader or a modal is open.
export function lockScroll(locked) {
    if (lenis) (locked ? lenis.stop() : lenis.start());
    document.documentElement.style.overflow = locked ? "hidden" : "";
}
