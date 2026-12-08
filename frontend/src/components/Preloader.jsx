import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const STAGES = ["BOOTING INTERFACE", "LOADING NEURAL FIELD", "CALIBRATING SIGNAL", "SYSTEM NOMINAL"];
const DURATION = 1300; // ms — short on purpose: a preloader should feel like a handshake, not a wait.

// The counter and ring are driven by refs, not React state, so the loader costs zero re-renders.
export default function Preloader({ onDone }) {
    const count = useRef(null);
    const ring = useRef(null);
    const stage = useRef(null);

    useEffect(() => {
        const start = performance.now();
        let raf; let timer;
        const tick = (now) => {
            const t = Math.min(1, (now - start) / DURATION);
            const eased = 1 - Math.pow(1 - t, 3);
            if (count.current) count.current.textContent = String(Math.round(eased * 100)).padStart(3, "0");
            if (ring.current) ring.current.style.strokeDashoffset = String(276 * (1 - eased));
            if (stage.current) stage.current.textContent = STAGES[Math.min(STAGES.length - 1, Math.floor(eased * STAGES.length))];
            if (t < 1) raf = requestAnimationFrame(tick);
            else timer = setTimeout(onDone, 180);
        };
        raf = requestAnimationFrame(tick);
        return () => { cancelAnimationFrame(raf); clearTimeout(timer); };
    }, [onDone]);

    return (
        <motion.div className="preloader" role="status" aria-label="Loading" initial={{ y: 0 }} exit={{ y: "-100%" }} transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }} data-testid="preloader">
            <div className="preloader-core">
                <svg viewBox="0 0 100 100" className="preloader-ring" aria-hidden="true">
                    <circle cx="50" cy="50" r="44" className="ring-track" />
                    <circle ref={ring} cx="50" cy="50" r="44" className="ring-fill" strokeDasharray="276" strokeDashoffset="276" />
                </svg>
                <span className="preloader-mark">λ</span>
            </div>
            <div className="preloader-brand">LB<span>/</span>LAB</div>
            <div className="preloader-meta"><span ref={stage}>{STAGES[0]}</span><b ref={count}>000</b></div>
        </motion.div>
    );
}
