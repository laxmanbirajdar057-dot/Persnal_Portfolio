import { memo } from "react";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { articles } from "@/constants/site";

function Journal({ onOpen }) {
    return (
        <section id="blog" className="section-pad journal-section">
            <Reveal>
                <div className="section-index">08 / TECHNICAL BLOG &amp; KNOWLEDGE SHARING</div>
                <div className="section-heading-row">
                    <h2>
                        Engineering
                        <br />
                        <span>field notes.</span>
                    </h2>
                    <p>
                        Structured notes on Large Language Models, RAG pipelines, agent orchestration, AWS deployment,
                        and LLMOps observability.
                    </p>
                </div>
            </Reveal>

            <div className="article-grid">
                {articles.map((a, i) => (
                    <button
                        className="article-card"
                        key={a.title}
                        onClick={() => onOpen({ kind: "article", index: i })}
                        data-testid={`journal-article-${i + 1}`}
                    >
                        <div className="article-top">
                            <span>
                                {a.category} {a.draft ? "· DRAFT NOTE" : ""}
                            </span>
                            <small>{a.date}</small>
                        </div>
                        <h3>{a.title}</h3>
                        <p className="article-summary">{a.summary}</p>
                        <div className="article-bottom">
                            <small>READING / {String(a.minutes).padStart(2, "0")} MIN</small>
                            <ArrowUpRight size={17} />
                        </div>
                    </button>
                ))}
            </div>
        </section>
    );
}

export default memo(Journal);
