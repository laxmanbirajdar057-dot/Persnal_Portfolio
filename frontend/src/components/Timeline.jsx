import { memo } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import { education, experience } from "@/constants/site";

function Timeline() {
    return (
        <>
            <section id="experience" className="section-pad timeline-section">
                <Reveal>
                    <div className="section-index">03 / PROFESSIONAL EXPERIENCE</div>
                    <div className="section-heading-row">
                        <h2>
                            Practical
                            <br />
                            <span>foundation.</span>
                        </h2>
                        <p>
                            Real operational exposure inside data processing and automated document workflows—grounded
                            strictly in work performed.
                        </p>
                    </div>
                </Reveal>

                <div className="timeline">
                    {experience.map((item) => (
                        <Reveal key={item.id}>
                            <article className="timeline-card" data-testid="experience-card">
                                <div className="timeline-aside">
                                    <span className="timeline-badge">
                                        <Briefcase size={13} /> {item.period}
                                    </span>
                                    <h3>{item.company}</h3>
                                    <p className="timeline-role">{item.role}</p>
                                </div>

                                <div className="timeline-content">
                                    <p className="timeline-summary">{item.summary}</p>
                                    <ul className="timeline-list">
                                        {item.highlights.map((h) => (
                                            <li key={h}>{h}</li>
                                        ))}
                                    </ul>
                                    <div className="tech-list">
                                        {item.tags.map((t) => (
                                            <span key={t}>{t}</span>
                                        ))}
                                    </div>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </section>

            <section id="education" className="section-pad timeline-section edu-section">
                <Reveal>
                    <div className="section-index">07 / EDUCATION</div>
                    <div className="section-heading-row">
                        <h2>
                            Academic
                            <br />
                            <span>lineage.</span>
                        </h2>
                        <p>
                            Formal Electronics &amp; Telecommunication training from Mumbai institutions supporting a
                            structured transition into AI &amp; Cloud Engineering.
                        </p>
                    </div>
                </Reveal>

                <div className="edu-timeline">
                    {education.map((edu, idx) => (
                        <Reveal key={edu.id} delay={idx * 0.08}>
                            <article className="edu-item" data-testid={`education-item-${idx + 1}`}>
                                <div className="edu-rail">
                                    <span className="edu-dot">
                                        <GraduationCap size={14} />
                                    </span>
                                    <span className="edu-step">0{idx + 1}</span>
                                </div>
                                <div className="edu-body">
                                    <span className="edu-degree">{edu.degree}</span>
                                    <h3>{edu.field}</h3>
                                    <h4>{edu.institution}</h4>
                                    <p>{edu.focus}</p>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </section>
        </>
    );
}

export default memo(Timeline);
