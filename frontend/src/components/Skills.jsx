import { memo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { skills } from "@/constants/site";

const CATEGORIES = Object.keys(skills);

function Skills() {
    const [active, setActive] = useState(CATEGORIES[0]);
    return (
        <section id="skills" className="section-pad skills-section">
            <Reveal>
                <div className="section-index">02 / CAPABILITY MAP</div>
                <div className="section-heading-row"><h2>Technical<br /><span>architecture.</span></h2><p>No inflated percentages. Just the tools and concepts I&apos;m actively using to build, learn, and connect systems.</p></div>
            </Reveal>
            <div className="skills-console">
                <div className="skill-tabs" role="tablist">
                    {CATEGORIES.map((cat, i) => <button role="tab" aria-selected={active === cat} className={active === cat ? "active" : ""} onClick={() => setActive(cat)} key={cat} data-testid={`skill-category-${i + 1}`}>{String(i + 1).padStart(2, "0")}<span>{cat}</span></button>)}
                </div>
                <div className="skill-panel">
                    <div className="panel-top"><span>ACTIVE MODULE</span><strong>{active}</strong><span className="panel-status">● LEARNING / BUILDING</span></div>
                    <div className="skill-nodes">
                        {skills[active].map((skill, i) => (
                            <motion.div key={`${active}-${skill}`} className="skill-node" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.045, duration: 0.45, ease: [0.22, 1, 0.36, 1] }} data-testid={`skill-node-${i + 1}`}>
                                <span>0{i + 1}</span>{skill}<ArrowUpRight size={14} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
export default memo(Skills);
