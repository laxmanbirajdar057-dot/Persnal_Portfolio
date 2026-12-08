import { memo } from "react";
import Reveal from "./Reveal";
import { interests } from "@/constants/site";

function About() {
    return (
        <section id="about" className="section-pad split-section">
            <Reveal className="section-intro"><div className="section-index">01 / THE MINDSET</div><h2>Beyond<br /><span>writing code.</span></h2></Reveal>
            <Reveal className="section-body" delay={0.1}>
                <p className="large-copy">I&apos;m an engineering graduate with an interest in building intelligent software systems. My technical interests span Artificial Intelligence, backend development, cloud computing, and automation.</p>
                <p>I enjoy understanding how systems work internally, connecting different technologies, and developing practical solutions. My focus is evolving from writing applications to understanding how intelligent systems are designed, integrated, deployed, and maintained.</p>
                <div className="interest-grid">
                    {interests.map(([num, title, copy]) => <div className="interest-card" key={num} data-testid={`interest-card-${num}`}><span>{num}</span><h3>{title}</h3><p>{copy}</p></div>)}
                </div>
            </Reveal>
        </section>
    );
}
export default memo(About);
