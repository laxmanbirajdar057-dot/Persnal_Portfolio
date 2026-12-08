import { memo, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import NeuralField from "./NeuralField";
import usePauseOffscreen from "./usePauseOffscreen";
import { heroSkills } from "@/constants/site";
import { scrollToId } from "@/lib/scroll";

const MARQUEE = ["INTELLIGENCE", "SYSTEMS", "AUTOMATION", "CURIOSITY", "INTELLIGENCE", "SYSTEMS"];

function Hero() {
    const reduced = useReducedMotion();
    const { scrollY } = useScroll();
    const visualY = useTransform(scrollY, [0, 800], [0, -60]); // gentle parallax: visual drifts slower than the page
    const marqueeRef = useRef(null);
    usePauseOffscreen(marqueeRef);
    return (
        <>
            <section className="hero section-pad">
                <div className="hero-copy">
                    <Reveal gate>
                        <div className="eyebrow"><span className="pulse-dot" /> AVAILABLE FOR AI & SOFTWARE ENGINEERING OPPORTUNITIES</div>
                        <h1 data-testid="hero-heading"><span>Building</span><span className="outline-line">Intelligence.</span><span>Engineering <em>Possibilities.</em></span></h1>
                        <p className="hero-lede">I build software solutions at the intersection of AI, automation, and engineering. Exploring LLM-powered applications, intelligent workflows, and scalable systems.</p>
                        <div className="hero-actions">
                            <button className="button button-primary" onClick={() => scrollToId("work")} data-testid="explore-work-button">Explore my work <ArrowUpRight size={17} /></button>
                            <button className="button button-ghost" onClick={() => scrollToId("contact")} data-testid="lets-connect-button">Let&apos;s connect <ChevronRight size={17} /></button>
                        </div>
                        <div className="skill-ticker">{heroSkills.map((s) => <span key={s}>{s}</span>)}</div>
                    </Reveal>
                </div>
                <Reveal className="hero-visual" delay={0.16} gate>
                    <motion.div style={reduced ? undefined : { y: visualY }}>
                        <div className="visual-label">NEURAL PROCESSING ENVIRONMENT <span>v.02.24</span></div>
                        <NeuralField />
                        <div className="visual-footer"><span>NODE 07 / ONLINE</span><span>◌ LIVE SIGNAL</span></div>
                    </motion.div>
                </Reveal>
                <div className="scroll-cue"><span>SCROLL TO EXPLORE</span><i /></div>
            </section>
            <div className="marquee" ref={marqueeRef}><div>{MARQUEE.map((x, i) => <span key={i}>{x} <b>✦</b></span>)}</div></div>
        </>
    );
}
export default memo(Hero);
