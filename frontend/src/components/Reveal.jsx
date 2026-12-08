import { createContext, useContext } from "react";
import { motion, useReducedMotion } from "framer-motion";

// `ready` flips to true when the preloader has finished, so hero reveals play *after* it, not behind it.
export const ReadyContext = createContext(true);
const EASE = [0.22, 1, 0.36, 1];

// Scroll-triggered fade + rise. Only transform/opacity are animated (compositor-only = no layout work).
// `gate` makes it wait for the preloader instead of waiting for scroll.
export default function Reveal({ children, className = "", delay = 0, gate = false }) {
    const reduced = useReducedMotion();
    const ready = useContext(ReadyContext);
    if (reduced) return <div className={className}>{children}</div>;
    if (gate) {
        return (
            <motion.div className={className} initial={{ opacity: 0, y: 24 }} animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }} transition={{ duration: 0.9, delay, ease: EASE }}>
                {children}
            </motion.div>
        );
    }
    return (
        <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.75, delay, ease: EASE }}>
            {children}
        </motion.div>
    );
}
