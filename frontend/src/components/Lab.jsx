import { memo } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { experiments } from "@/constants/site";

function Lab({ onOpen }) {
    return (
        <section id="lab" className="section-pad lab-section">
            <Reveal>
                <div className="section-index">04 / EXPERIMENTAL SPACE</div>
                <div className="section-heading-row"><h2>Inside my<br /><span>AI lab.</span></h2><p className="lab-note"><span className="pulse-dot" /> CONCEPTUAL EXPERIMENTS / NOT PRODUCTION CLAIMS</p></div>
            </Reveal>
            <div className="experiment-grid">
                {experiments.map(([num, title, copy, arch, tech]) => (
                    <Reveal key={num} delay={Number(num) * 0.08}>
                        <article className="experiment-card" data-testid={`experiment-card-${num}`}>
                            <div className="experiment-number">EXP. {num}</div><h3>{title}</h3><p>{copy}</p>
                            <div className="experiment-arch">{arch}</div>
                            <div className="tech-list">{tech.map((t) => <span key={t}>{t}</span>)}</div>
                            <button className="text-link" onClick={() => onOpen({ kind: "experiment", num })} data-testid={`experiment-detail-${num}`}>View approach <ArrowUpRight size={15} /></button>
                        </article>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
export default memo(Lab);
