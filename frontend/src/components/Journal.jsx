import { memo } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { articles } from "@/constants/site";

function Journal({ onOpen }) {
    return (
        <section id="journal" className="section-pad journal-section">
            <Reveal>
                <div className="section-index">05 / FIELD NOTES</div>
                <div className="section-heading-row"><h2>Thinking like<br /><span>an engineer.</span></h2><p>A learning journal for the questions that sit between models, products, and the real world.</p></div>
            </Reveal>
            <div className="article-grid">
                {articles.map((a, i) => (
                    <button className="article-card" key={a.title} onClick={() => onOpen({ kind: "article", index: i })} data-testid={`journal-article-${i + 1}`}>
                        <span>NOTE 0{i + 1}{a.sample ? " / SAMPLE" : ""}</span><h3>{a.title}</h3>
                        <div className="article-bottom"><small>READING / {String(a.minutes).padStart(2, "0")} MIN</small><ArrowUpRight size={17} /></div>
                    </button>
                ))}
            </div>
        </section>
    );
}
export default memo(Journal);
