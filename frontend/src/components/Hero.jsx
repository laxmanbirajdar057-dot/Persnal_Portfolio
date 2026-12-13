import { memo, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import Reveal from "./Reveal";
import NeuralField from "./NeuralField";
import usePauseOffscreen from "./usePauseOffscreen";
import { contact, heroSkills, profile } from "@/constants/site";
import { scrollToId } from "@/lib/scroll";

const MARQUEE = [
    "INTELLIGENCE",
    "SYSTEMS",
    "AUTOMATION",
    "LLMOPS",
    "CLOUD ARCHITECTURE",
    "INTELLIGENCE",
    "SYSTEMS",
    "AUTOMATION",
];

function Hero() {
    const reduced = useReducedMotion();
    const { scrollY } = useScroll();
    const visualY = useTransform(scrollY, [0, 800], [0, -48]);
    const marqueeRef = useRef(null);
    usePauseOffscreen(marqueeRef);

    return (
        <>
            <section className="hero section-pad">
                <div className="hero-copy">
                    <Reveal gate>
                        <div className="eyebrow">
                            <span className="pulse-dot" /> {profile.eyebrow}
                        </div>
                        <h1 data-testid="hero-heading">
                            <span>{profile.name}</span>
                        </h1>
                        <p className="hero-subtitle">Building Intelligent AI Systems &amp; Cloud Workflows.</p>
                        <p className="hero-lede">{profile.intro}</p>

                        <div className="hero-actions">
                            <button
                                className="button button-primary"
                                onClick={() => scrollToId("projects")}
                                data-testid="view-projects-button"
                            >
                                View Projects <ArrowRight size={16} />
                            </button>
                            <a
                                className="button button-ghost"
                                href={profile.resumeUrl}
                                download="Laxman_Birajdar_Resume.pdf"
                                data-testid="download-resume-button"
                            >
                                Download Resume <Download size={16} />
                            </a>
                        </div>

                        <div className="hero-meta-row">
                            <div className="social-pills">
                                <a
                                    href={contact.github.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="GitHub profile"
                                    title="GitHub"
                                    data-testid="hero-github-link"
                                >
                                    <Github size={16} />
                                </a>
                                <a
                                    href={contact.linkedin.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label="LinkedIn profile"
                                    title="LinkedIn"
                                    data-testid="hero-linkedin-link"
                                >
                                    <Linkedin size={16} />
                                </a>
                            </div>
                            <div className="skill-ticker">
                                {heroSkills.map((s) => (
                                    <span key={s}>{s}</span>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                </div>

                <Reveal className="hero-visual" delay={0.14} gate>
                    <motion.div style={reduced ? undefined : { y: visualY }}>
                        <NeuralField />
                    </motion.div>
                </Reveal>
            </section>

            <div className="marquee" ref={marqueeRef}>
                <div>
                    {MARQUEE.map((x, i) => (
                        <span key={i}>
                            {x} <b>✦</b>
                        </span>
                    ))}
                </div>
            </div>
        </>
    );
}

export default memo(Hero);
