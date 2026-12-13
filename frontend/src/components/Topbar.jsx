import { memo, useCallback, useState } from "react";
import { Command, Menu, Sparkles, X } from "lucide-react";
import { navItems, profile } from "@/constants/site";
import { scrollToId } from "@/lib/scroll";

function Topbar({ onOpenBrief, onOpenCmd }) {
    const [open, setOpen] = useState(false);
    const go = useCallback((id) => {
        scrollToId(id);
        setOpen(false);
    }, []);

    return (
        <header className="topbar">
            <button className="brand" onClick={() => go("top")} data-testid="brand-home-link">
                <span className="brand-mark">[λ]</span>
                <span>
                    LB<span className="muted">/</span>LAB
                </span>
            </button>

            <nav className={open ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
                {navItems.map(([id, label]) => (
                    <button key={id} onClick={() => go(id)} data-testid={`nav-${id}-link`}>
                        {label}
                    </button>
                ))}
            </nav>

            <div className="topbar-actions">
                <button
                    type="button"
                    className="workbench-pill"
                    onClick={onOpenBrief}
                    title="30-Second Recruiter Summary"
                    data-testid="recruiter-brief-button"
                >
                    <Sparkles size={13} />
                    <span>30s Brief</span>
                </button>
                <button
                    type="button"
                    className="cmd-pill"
                    onClick={onOpenCmd}
                    title="Open Command Palette (Ctrl+K)"
                    aria-label="Open Command Palette"
                    data-testid="command-palette-button"
                >
                    <Command size={13} />
                    <span>K</span>
                </button>
                <button
                    className="menu-button"
                    onClick={() => setOpen((o) => !o)}
                    aria-label="Toggle navigation"
                    aria-expanded={open}
                    data-testid="mobile-menu-button"
                >
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>
            <span className="sr-only">{profile.name}</span>
        </header>
    );
}

export default memo(Topbar);
