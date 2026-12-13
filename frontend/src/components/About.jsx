import { memo } from "react";
import Reveal from "./Reveal";
import { careerInterests, profile } from "@/constants/site";

function About() {
    return (
        <section id="about" className="section-pad split-section">
            <Reveal className="section-intro">
                <div className="section-index">01 / ABOUT ME</div>
                <h2>
                    Engineering
                    <br />
                    <span>background to AI.</span>
                </h2>
            </Reveal>

            <Reveal className="section-body" delay={0.1}>
                <p className="large-copy">{profile.intro}</p>
                <p>{profile.focusStatement}</p>
                <p>
                    Starting from an Electronics and Telecommunication Engineering foundation, my work is evolving toward
                    LLM integrations, AI agents, intelligent document automation, and long-term growth in AI
                    infrastructure, MLOps, and LLMOps.
                </p>

                <div className="interest-grid">
                    {careerInterests.map(([num, title, copy]) => (
                        <div className="interest-card" key={num} data-testid={`interest-card-${num}`}>
                            <span>{num}</span>
                            <h3>{title}</h3>
                            <p>{copy}</p>
                        </div>
                    ))}
                </div>
            </Reveal>
        </section>
    );
}

export default memo(About);
