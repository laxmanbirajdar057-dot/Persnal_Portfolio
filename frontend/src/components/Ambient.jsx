import { memo } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

// Background glow blobs with scroll parallax + a thin scroll-progress bar.
// useScroll/useTransform write straight to the element's transform — no React re-render on scroll.
function Ambient() {
    const reduced = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const yA = useTransform(scrollYProgress, [0, 1], [0, -260]);
    const yB = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
    return (
        <>
            <motion.div className="ambient ambient-a" style={reduced ? undefined : { y: yA }} aria-hidden="true"><i /></motion.div>
            <motion.div className="ambient ambient-b" style={reduced ? undefined : { y: yB }} aria-hidden="true"><i /></motion.div>
            {!reduced && <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />}
        </>
    );
}
export default memo(Ambient);
