import { memo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Code2, Cpu, ExternalLink, Github, Plus } from "lucide-react";
import Reveal from "./Reveal";
import { projects } from "@/constants/site";

function ProjectSchematic({ project }) {
    return (
        <div className="project-diagram" aria-label={`${project.name} architecture schematic`}>
            <div className="diagram-header">
                <span>SYSTEM BLUEPRINT</span>
                <em>{project.status.toUpperCase()}</em>
            </div>
            <div className="diagram-flow">
                <div className="diagram-node">
                    <small>INPUT</small>
                    <b>{project.inputLabel}</b>
                </div>
                <div className="diagram-wire" />
                <div className="diagram-core">{project.glyph}</div>
                <div className="diagram-wire" />
                <div className="diagram-node">
                    <small>OUTPUT</small>
                    <b>{project.outputLabel}</b>
                </div>
            </div>
            <div className="diagram-route">{project.details.architecture}</div>
        </div>
    );
}

function Work({ onInspectArchitecture }) {
    const [openId, setOpenId] = useState("01");
    const [poTab, setPoTab] = useState("json");

    return (
        <section id="projects" className="section-pad work-section">
            <Reveal>
                <div className="section-index">04 / FEATURED PROJECTS WORKBENCH</div>
                <div className="section-heading-row">
                    <h2>
                        AI systems
                        <br />
                        <span>&amp; blueprints.</span>
                    </h2>
                    <p>
                        Proposed and planned portfolio architectures demonstrating problem framing, LLM orchestration,
                        validation, and AWS cloud design—transparently labeled by stage.
                    </p>
                </div>
            </Reveal>

            <div className="project-stack">
                {projects.map((project, i) => {
                    const isOpen = openId === project.id;
                    return (
                        <Reveal key={project.id} delay={i * 0.06}>
                            <article className={`project-card project-${i + 1}`} data-testid={`project-card-${project.id}`}>
                                <div className="project-meta">
                                    <span>
                                        {project.id} / {project.category}
                                    </span>
                                    <span className={`status-pill status-${project.status.toLowerCase().replace(/\s+/g, "-")}`}>
                                        <i /> {project.status} Project
                                    </span>
                                </div>

                                <div className="project-main">
                                    <div>
                                        <h3>{project.name}</h3>
                                        <p>{project.description}</p>

                                        <ul className="project-features">
                                            {project.features.map((f) => (
                                                <li key={f}>
                                                    <CheckCircle2 size={13} /> {f}
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="tech-list">
                                            {project.tech.map((t) => (
                                                <span key={t}>{t}</span>
                                            ))}
                                        </div>

                                        <div className="project-links">
                                            {project.repo ? (
                                                <a
                                                    href={project.repo}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    data-testid={`project-repo-${project.id}`}
                                                >
                                                    <Github size={14} /> GitHub
                                                </a>
                                            ) : (
                                                <span className="link-placeholder" title="Repository will be linked upon implementation">
                                                    <Github size={14} /> GitHub (In Build Queue)
                                                </span>
                                            )}

                                            {project.demo ? (
                                                <a
                                                    href={project.demo}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    data-testid={`project-demo-${project.id}`}
                                                >
                                                    <ExternalLink size={14} /> Live Demo
                                                </a>
                                            ) : (
                                                <span className="link-placeholder" title="Demo available once deployed">
                                                    <ArrowUpRight size={14} /> Demo ({project.status})
                                                </span>
                                            )}

                                            <button
                                                type="button"
                                                className="arch-jump-btn"
                                                onClick={() => onInspectArchitecture(project.archId)}
                                                data-testid={`project-arch-${project.id}`}
                                            >
                                                <Cpu size={14} /> Architecture
                                            </button>
                                        </div>
                                    </div>

                                    <ProjectSchematic project={project} />
                                </div>

                                <button
                                    className="case-toggle"
                                    aria-expanded={isOpen}
                                    onClick={() => setOpenId(isOpen ? null : project.id)}
                                    data-testid={`project-case-study-${project.id}`}
                                >
                                    {isOpen ? "Hide technical breakdown" : "Inspect problem, solution, architecture & challenges"}
                                    <Plus className={isOpen ? "rotated" : ""} size={18} />
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            className="case-study-wrap"
                                            style={{ overflow: "hidden" }}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                                        >
                                            <div className="case-study">
                                                {Object.entries(project.details).map(([key, value]) => (
                                                    <div key={key}>
                                                        <span>{key}</span>
                                                        <p>{value}</p>
                                                    </div>
                                                ))}
                                            </div>

                                            {project.sampleInspection && (
                                                <div className="sample-inspector">
                                                    <div className="inspector-bar">
                                                        <span>
                                                            <Code2 size={14} /> SAMPLE SCHEMA TRANSFORMATION (CONCEPTUAL DEMO)
                                                        </span>
                                                        <div className="inspector-tabs">
                                                            <button
                                                                type="button"
                                                                className={poTab === "raw" ? "active" : ""}
                                                                onClick={() => setPoTab("raw")}
                                                            >
                                                                Raw PO Input
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className={poTab === "json" ? "active" : ""}
                                                                onClick={() => setPoTab("json")}
                                                            >
                                                                Validated JSON
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <pre>{poTab === "raw" ? project.sampleInspection.raw : project.sampleInspection.json}</pre>
                                                </div>
                                            )}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </article>
                        </Reveal>
                    );
                })}
            </div>
        </section>
    );
}

export default memo(Work);
