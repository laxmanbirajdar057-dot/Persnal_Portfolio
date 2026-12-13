import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { articles } from "@/constants/site";
import { lockScroll } from "@/lib/scroll";

export default function ArticleModal({ item, onClose }) {
    const closeRef = useRef(null);
    const article = articles[item.index] || articles[0];

    useEffect(() => {
        lockScroll(true);
        closeRef.current?.focus();
        const onKey = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            lockScroll(false);
        };
    }, [onClose]);

    return (
        <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
        >
            <motion.div
                className="reading-modal"
                role="dialog"
                aria-modal="true"
                data-lenis-prevent
                initial={{ y: 30, opacity: 0, scale: 0.98 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    ref={closeRef}
                    className="modal-close"
                    onClick={onClose}
                    aria-label="Close"
                    data-testid="modal-close-button"
                >
                    <X />
                </button>
                <span>
                    {article.category} · {article.date} · {article.minutes} MIN READ
                </span>
                <h2>{article.title}</h2>
                {article.body.map((p, i) => (
                    <p key={i}>{p}</p>
                ))}
            </motion.div>
        </motion.div>
    );
}
