import { useCallback, useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import About from "@/components/About";
import Ambient from "@/components/Ambient";
import Architecture from "@/components/Architecture";
import ArticleModal from "@/components/ArticleModal";
import BackToTop from "@/components/BackToTop";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Journal from "@/components/Journal";
import NotFound from "@/components/NotFound";
import Preloader from "@/components/Preloader";
import { ReadyContext } from "@/components/Reveal";
import Skills from "@/components/Skills";
import Terminal from "@/components/Terminal";
import Timeline from "@/components/Timeline";
import Topbar from "@/components/Topbar";
import Work from "@/components/Work";
import { CommandPalette, RecruiterBriefModal, WorkbenchRail } from "@/components/WorkbenchHUD";
import { initScroll, lockScroll, scrollToId } from "@/lib/scroll";

const SEEN_KEY = "lblab-intro-seen";
const hasSeenIntro = () => {
    try {
        return sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
        return false;
    }
};

function Home() {
    const reduced = useReducedMotion();
    const [ready, setReady] = useState(() => hasSeenIntro());
    const [modal, setModal] = useState(null);
    const [briefOpen, setBriefOpen] = useState(false);
    const [cmdOpen, setCmdOpen] = useState(false);
    const [archId, setArchId] = useState("llm-app");

    const showIntro = !ready && !reduced;

    useEffect(() => initScroll(), []);

    useEffect(() => {
        if (showIntro) {
            lockScroll(true);
            return () => lockScroll(false);
        }
        return undefined;
    }, [showIntro]);

    useEffect(() => {
        const onKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setCmdOpen((prev) => !prev);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    const finishIntro = useCallback(() => {
        try {
            sessionStorage.setItem(SEEN_KEY, "1");
        } catch {
            /* private mode */
        }
        setReady(true);
    }, []);

    const closeModal = useCallback(() => setModal(null), []);
    const handleInspectArch = useCallback((id) => {
        setArchId(id || "llm-app");
        scrollToId("architecture");
    }, []);

    return (
        <ReadyContext.Provider value={ready || reduced}>
            <div className={`site-shell${ready || reduced ? " is-ready" : ""}`}>
                <Ambient />
                <Topbar onOpenBrief={() => setBriefOpen(true)} onOpenCmd={() => setCmdOpen(true)} />
                <WorkbenchRail />
                <main id="top">
                    <Hero />
                    <About />
                    <Skills />
                    <Timeline />
                    <Work onInspectArchitecture={handleInspectArch} />
                    <Architecture selectedArchId={archId} onSelectArch={setArchId} />
                    <Certifications />
                    <Journal onOpen={setModal} />
                    <Terminal />
                    <Contact />
                </main>
                <footer>
                    <span>© {new Date().getFullYear()} LAXMAN BIRAJDAR / AI ENGINEER WORKBENCH</span>
                    <span>GENAI · PYTHON · AWS · LLMOPS</span>
                </footer>
                <BackToTop />
                <AnimatePresence>{modal && <ArticleModal item={modal} onClose={closeModal} />}</AnimatePresence>
                <RecruiterBriefModal open={briefOpen} onClose={() => setBriefOpen(false)} onJump={scrollToId} />
                <CommandPalette
                    open={cmdOpen}
                    onClose={() => setCmdOpen(false)}
                    onSelectArch={setArchId}
                    onOpenBrief={() => setBriefOpen(true)}
                />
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
