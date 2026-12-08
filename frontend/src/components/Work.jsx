import { memo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Github, Plus } from "lucide-react";
import Reveal from "./Reveal";
import { projects } from "@/constants/site";

function Work() {
    const [openId, setOpenId] = useState(null);
    return (
        <section id="work" className="section-pad work-section">
            <Reveal>
                <div className="section-index">03 / SELECTED SYSTEMS</div>
                <div className="section-heading-row"><h2>Built to<br /><span>understand.</span></h2><p>Concepts and projects that show how I think about products, APIs, models, and the systems that connect them.</p></div>
            </Reveal>
            <div className="project-stack">
                {projects.map((project, i) => (
                    <Reveal key={project.id} delay={i * 0.08}>
                        <article className={`project-card project-${i + 1}`} data-testid={`project-card-${project.id}`}>
                            <div className="project-meta"><span>{project.id} / {project.type}</span><span>CASE STUDY <ChevronDown size={15} /></span></div>
                            <div className="project-main">
                                <div>
                                    <h3>{project.name}</h3><h4>{project.title}</h4><p>{project.description}</p>
                                    <div className="tech-list">{project.tech.map((t) => <span key={t}>{t}</span>)}</div>
                                    {(project.repo || project.demo) && (
                                        <div className="project-links">
                                            {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" data-testid={`project-repo-${project.id}`}><Github size={14} /> GitHub repository</a>}
                                            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" data-testid={`project-demo-${project.id}`}>Live demo <ArrowUpRight size={14} /></a>}
                                        </div>
                                    )}
                                </div>
                                <div className="project-diagram"><div className="diagram-line" /><span>INPUT</span><b>{project.input}</b><div className="diagram-core">{project.glyph}</div><span>OUTPUT</span></div>
                            </div>
                            <button className="case-toggle" aria-expanded={openId === project.id} onClick={() => setOpenId(openId === project.id ? null : project.id)} data-testid={`project-case-study-${project.id}`}>
                                {openId === project.id ? "Close case study" : "Open technical case study"}<Plus className={openId === project.id ? "rotated" : ""} size={18} />
                            </button>
                            <AnimatePresence initial={false}>
                                {openId === project.id && (
                                    <motion.div className="case-study" style={{ overflow: "hidden" }} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                                        {Object.entries(project.details).map(([key, value]) => <div key={key}><span>{key}</span><p>{value}</p></div>)}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </article>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
export default memo(Work);
