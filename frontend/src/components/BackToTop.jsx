import { memo, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { scrollToTop } from "@/lib/scroll";

function BackToTop() {
    const [show, setShow] = useState(false);
    useEffect(() => {
        let queued = false;
        const onScroll = () => {
            if (queued) return;
            queued = true;
            requestAnimationFrame(() => { queued = false; setShow(window.scrollY > 700); }); // React bails out when the boolean is unchanged
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return (
        <AnimatePresence>
            {show && (
                <motion.button className="back-top" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.3 }} onClick={scrollToTop} data-testid="back-to-top-button">
                    <ArrowUpRight size={16} /> TOP
                </motion.button>
            )}
        </AnimatePresence>
    );
}
export default memo(BackToTop);
