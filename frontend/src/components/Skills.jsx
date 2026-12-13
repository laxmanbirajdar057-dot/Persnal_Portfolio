import { memo, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { skillMaturityMeta, skills } from "@/constants/site";

const CATEGORIES = Object.keys(skills);
const MATURITY_FILTERS = [
    ["all", "All Levels"],
    ["working", "Currently Working With"],
    ["familiar", "Familiar With"],
    ["learning", "Currently Learning"],
];

function Skills() {
    const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
    const [maturityFilter, setMaturityFilter] = useState("all");

    const visibleSkills = useMemo(() => {
        const list = skills[activeCategory] || [];
        if (maturityFilter === "all") return list;
        return list.filter((item) => item.level === maturityFilter);
    }, [activeCategory, maturityFilter]);

    return (
        <section id="skills" className="section-pad skills-section">
            <Reveal>
                <div className="section-index">02 / TECHNICAL SKILLS WORKBENCH</div>
                <div className="section-heading-row">
                    <h2>
                        Capability
                        <br />
                        <span>matrix.</span>
                    </h2>
                    <p>
                        Transparent skill tiers distinguishing tools I actively work with, concepts I am familiar with,
                        and infrastructure I am currently learning.
                    </p>
                </div>
            </Reveal>

            <div className="maturity-bar" role="group" aria-label="Filter skills by experience tier">
                {MATURITY_FILTERS.map(([key, label]) => (
                    <button
                        key={key}
                        type="button"
                        className={`maturity-chip${maturityFilter === key ? " is-active" : ""}${key !== "all" ? ` tier-${key}` : ""}`}
                        onClick={() => setMaturityFilter(key)}
                        data-testid={`skill-filter-${key}`}
                    >
                        {key !== "all" && <i />}
                        {label}
                    </button>
                ))}
            </div>

            <div className="skills-console">
                <div className="skill-tabs" role="tablist" aria-label="Skill categories">
                    {CATEGORIES.map((cat, i) => {
                        const count =
                            maturityFilter === "all"
                                ? skills[cat].length
                                : skills[cat].filter((s) => s.level === maturityFilter).length;
                        return (
                            <button
                                role="tab"
                                aria-selected={activeCategory === cat}
                                className={activeCategory === cat ? "active" : ""}
                                onClick={() => setActiveCategory(cat)}
                                key={cat}
                                data-testid={`skill-category-${i + 1}`}
                            >
                                <b>{String(i + 1).padStart(2, "0")}</b>
                                <span>{cat}</span>
                                <small>{count}</small>
                            </button>
                        );
                    })}
                </div>

                <div className="skill-panel">
                    <div className="panel-top">
                        <span>WORKBENCH MODULE</span>
                        <strong>{activeCategory.toUpperCase()}</strong>
                        <span className="panel-status">● HONEST PROFICIENCY TIERS</span>
                    </div>

                    {visibleSkills.length === 0 ? (
                        <div className="skill-empty">
                            No technologies in <strong>{activeCategory}</strong> match{" "}
                            <strong>{skillMaturityMeta[maturityFilter]?.label}</strong>. Switch filter to &ldquo;All
                            Levels&rdquo; or pick another module.
                        </div>
                    ) : (
                        <div className="skill-nodes">
                            {visibleSkills.map((skill, i) => {
                                const meta = skillMaturityMeta[skill.level];
                                return (
                                    <motion.div
                                        key={`${activeCategory}-${skill.name}`}
                                        className={`skill-node tier-${skill.level}`}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.04, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                        data-testid={`skill-node-${i + 1}`}
                                    >
                                        <div className="skill-node-top">
                                            <span>{String(i + 1).padStart(2, "0")}</span>
                                            <em className={`tier-badge tier-${skill.level}`}>{meta.label}</em>
                                        </div>
                                        <strong>{skill.name}</strong>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

export default memo(Skills);
