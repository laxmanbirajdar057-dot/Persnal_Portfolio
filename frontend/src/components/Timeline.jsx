import { memo } from "react";
import Reveal from "./Reveal";
import { timeline } from "@/constants/site";

function Timeline() {
    return (
        <section className="section-pad timeline-section">
            <Reveal><div className="section-index">06 / THE PATH SO FAR</div><h2>Learning in<br /><span>public.</span></h2></Reveal>
            <div className="timeline">
                {timeline.map(([when, title, copy]) => <div className="timeline-item" key={title}><span>{when}</span><div><h3>{title}</h3><p>{copy}</p></div></div>)}
            </div>
        </section>
    );
}
export default memo(Timeline);
