import { useEffect } from "react";

// Infinite CSS animations keep burning main-thread time even when scrolled out of view.
// This flips data-paused on the element when it leaves the viewport (CSS then pauses its animations).
export default function usePauseOffscreen(ref) {
    useEffect(() => {
        const el = ref.current;
        if (!el || !("IntersectionObserver" in window)) return undefined;
        const io = new IntersectionObserver(([entry]) => { el.dataset.paused = entry.isIntersecting ? "false" : "true"; }, { rootMargin: "80px" });
        io.observe(el);
        return () => io.disconnect();
    }, [ref]);
}
