import { useCallback, useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import Ambient from "@/components/Ambient";
import ArticleModal from "@/components/ArticleModal";
import About from "@/components/About";
import BackToTop from "@/components/BackToTop";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Journal from "@/components/Journal";
import Lab from "@/components/Lab";
import NotFound from "@/components/NotFound";
import Preloader from "@/components/Preloader";
import { ReadyContext } from "@/components/Reveal";
import Skills from "@/components/Skills";
import Terminal from "@/components/Terminal";
import Timeline from "@/components/Timeline";
import Topbar from "@/components/Topbar";
import Work from "@/components/Work";
import { initScroll, lockScroll } from "@/lib/scroll";

const SEEN_KEY = "lblab-intro-seen";
const hasSeenIntro = () => { try { return sessionStorage.getItem(SEEN_KEY) === "1"; } catch { return false; } };

// App is deliberately thin: it only owns "is the intro done" and "which modal is open".
// Every section is memoized and owns its own state, so a keystroke or tab click never re-renders the page.
function Home() {
    const reduced = useReducedMotion();
    const [ready, setReady] = useState(() => hasSeenIntro());
    const [modal, setModal] = useState(null);
    const showIntro = !ready && !reduced;

    useEffect(() => initScroll(), []);
    useEffect(() => { if (showIntro) { lockScroll(true); return () => lockScroll(false); } return undefined; }, [showIntro]);

    const finishIntro = useCallback(() => { try { sessionStorage.setItem(SEEN_KEY, "1"); } catch { /* private mode */ } setReady(true); }, []);
    const closeModal = useCallback(() => setModal(null), []);

    return (
        <ReadyContext.Provider value={ready || reduced}>
            <div className={`site-shell${ready || reduced ? " is-ready" : ""}`}>
                <Ambient />
                <Topbar />
                <main id="top">
                    <Hero />
                    <About />
                    <Skills />
                    <Work />
                    <Lab onOpen={setModal} />
                    <Journal onOpen={setModal} />
                    <Timeline />
                    <Terminal />
                    <Contact />
                </main>
                <footer><span>© {new Date().getFullYear()} LAXMAN BIRAJDAR / BUILT WITH CURIOSITY</span><span>AI ENGINEERING / SOFTWARE / CLOUD</span></footer>
                <BackToTop />
                <AnimatePresence>{modal && <ArticleModal item={modal} onClose={closeModal} />}</AnimatePresence>
            </div>
            <AnimatePresence>{showIntro && <Preloader onDone={finishIntro} />}</AnimatePresence>
        </ReadyContext.Provider>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </BrowserRouter>
    );
}
