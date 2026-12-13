import { memo, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, Search, X } from "lucide-react";
import {
    architectures,
    contact,
    education,
    experience,
    profile,
    projects,
    workbenchSections,
} from "@/constants/site";
import { lockScroll, scrollToId } from "@/lib/scroll";

export function WorkbenchRail() {
    const [visible, setVisible] = useState(false);
    const [activeId, setActiveId] = useState("top");

    useEffect(() => {
        const onScroll = () => {
            setVisible(window.scrollY > 420);
            let current = "top";
            for (const sec of workbenchSections) {
                if (sec.id === "top") continue;
                const el = document.getElementById(sec.id);
                if (el && el.getBoundingClientRect().top <= 240) current = sec.id;
            }
            setActiveId(current);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <aside className={`workbench-rail${visible ? " is-visible" : ""}`} aria-label="Workbench section index">
            <div className="rail-head">
                <i /> WORKBENCH
            </div>
            {workbenchSections.map((s) => (
                <button
                    key={s.id}
                    type="button"
                    className={activeId === s.id ? "is-active" : ""}
                    onClick={() => scrollToId(s.id)}
                >
                    <span>{s.code}</span>
                    <em>{s.label}</em>
                </button>
            ))}
        </aside>
    );
}

export function RecruiterBriefModal({ open, onClose, onJump }) {
    useEffect(() => {
        if (!open) return undefined;
        lockScroll(true);
        const onKey = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => {
            window.removeEventListener("keydown", onKey);
            lockScroll(false);
        };
    }, [open, onClose]);

    const exp = experience[0];

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="brief-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label="30-Second Recruiter Brief"
                        data-lenis-prevent
                        initial={{ y: 24, opacity: 0, scale: 0.98 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        exit={{ y: 16, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="brief-header">
                            <div>
                                <span>30-SECOND RECRUITER BRIEF</span>
                                <h2>{profile.name}</h2>
                                <p>{profile.roleLine}</p>
                            </div>
                            <button className="modal-close" onClick={onClose} aria-label="Close brief">
                                <X size={18} />
                            </button>
                        </div>

                        <div className="brief-grid">
                            <div className="brief-block">
                                <span>WHO I AM</span>
                                <p>{profile.intro}</p>
                            </div>
                            <div className="brief-block">
                                <span>CURRENT EXPERIENCE</span>
                                <strong>
                                    {exp.company} — {exp.role}
                                </strong>
                                <p>{exp.summary}</p>
                            </div>
                            <div className="brief-block">
                                <span>CORE STACK</span>
                                <p>
                                    <strong>Working:</strong> Python, SQL, LLMs, Prompt Eng., Structured JSON, FastAPI,
                                    Git
                                    <br />
                                    <strong>Familiar:</strong> LangChain, OpenAI, Claude, PostgreSQL, FAISS, ChromaDB,
                                    AWS (EC2/S3/Lambda/IAM), Docker
                                    <br />
                                    <strong>Learning:</strong> LangGraph, AWS Bedrock, Terraform, Kubernetes, LangSmith,
                                    Prometheus, Grafana
                                </p>
                            </div>
                            <div className="brief-block">
                                <span>EDUCATION</span>
                                <p>
                                    {education[0].degree} ({education[0].field}) — {education[0].institution}
                                    <br />
                                    {education[1].degree} ({education[1].field}) — {education[1].institution}
                                </p>
                            </div>
                        </div>

                        <div className="brief-projects">
                            <span>PORTFOLIO PROJECT BLUEPRINTS (PROPOSED / PLANNED)</span>
                            <div className="brief-proj-list">
                                {projects.map((p) => (
                                    <button
                                        key={p.id}
                                        type="button"
                                        onClick={() => {
                                            onClose();
                                            onJump("projects");
                                        }}
                                    >
                                        <b>
                                            {p.id} · {p.name}
                                        </b>
                                        <em>{p.status}</em>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="brief-actions">
                            <a
                                className="button button-primary"
                                href={profile.resumeUrl}
                                download="Laxman_Birajdar_Resume.pdf"
                            >
                                Download Resume <Download size={15} />
                            </a>
                            <a className="button button-ghost" href={`mailto:${contact.email}`}>
                                <Mail size={15} /> Email
                            </a>
                            <a className="button button-ghost" href={contact.github.url} target="_blank" rel="noreferrer">
                                <Github size={15} /> GitHub
                            </a>
                            <a
                                className="button button-ghost"
                                href={contact.linkedin.url}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <Linkedin size={15} /> LinkedIn
                            </a>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export function CommandPalette({ open, onClose, onSelectArch, onOpenBrief }) {
    const [query, setQuery] = useState("");
    const inputRef = useRef(null);

    useEffect(() => {
        if (!open) return undefined;
        setQuery("");
        lockScroll(true);
        const focusTimer = setTimeout(() => inputRef.current?.focus(), 40);
        const onKey = (e) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);
        return () => {
            clearTimeout(focusTimer);
            window.removeEventListener("keydown", onKey);
            lockScroll(false);
        };
    }, [open, onClose]);

    const actions = useMemo(() => {
        const navActions = workbenchSections.map((s) => ({
            id: `nav-${s.id}`,
            group: "Navigate",
            label: `${s.code} / ${s.label}`,
            run: () => scrollToId(s.id),
        }));
        const archActions = architectures.map((a) => ({
            id: `arch-${a.id}`,
            group: "Architecture",
            label: `Inspect ${a.title}`,
            run: () => {
                onSelectArch(a.id);
                scrollToId("architecture");
            },
        }));
        const utilActions = [
            {
                id: "util-brief",
                group: "Quick Action",
                label: "Open 30-Second Recruiter Brief",
                run: () => onOpenBrief(),
            },
            {
                id: "util-resume",
                group: "Quick Action",
                label: "Download Resume (PDF)",
                run: () => {
                    const link = document.createElement("a");
                    link.href = profile.resumeUrl;
                    link.download = "Laxman_Birajdar_Resume.pdf";
                    link.click();
                },
            },
            {
                id: "util-github",
                group: "External",
                label: "Open GitHub Profile",
                run: () => window.open(contact.github.url, "_blank", "noopener,noreferrer"),
            },
            {
                id: "util-linkedin",
                group: "External",
                label: "Open LinkedIn Profile",
                run: () => window.open(contact.linkedin.url, "_blank", "noopener,noreferrer"),
            },
        ];
        return [...utilActions, ...navActions, ...archActions];
    }, [onOpenBrief, onSelectArch]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return actions;
        return actions.filter(
            (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
        );
    }, [actions, query]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="cmd-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Workbench Command Palette"
                        data-lenis-prevent
                        initial={{ y: -16, opacity: 0, scale: 0.98 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="cmd-input-row">
                            <Search size={16} />
                            <input
                                ref={inputRef}
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Jump to section, architecture diagram, or resume..."
                                aria-label="Command palette search"
                            />
                            <button type="button" onClick={onClose} aria-label="Close command palette">
                                ESC
                            </button>
                        </div>

                        <div className="cmd-results">
                            {filtered.length === 0 ? (
                                <div className="cmd-empty">No matching command found.</div>
                            ) : (
                                filtered.map((item) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        className="cmd-item"
                                        onClick={() => {
                                            onClose();
                                            item.run();
                                        }}
                                    >
                                        <span>{item.group}</span>
                                        <strong>{item.label}</strong>
                                        <ArrowRight size={14} />
                                    </button>
                                ))
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
