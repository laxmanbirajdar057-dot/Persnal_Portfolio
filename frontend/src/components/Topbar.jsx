import { memo, useCallback, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/constants/site";
import { scrollToId } from "@/lib/scroll";

function Topbar() {
    const [open, setOpen] = useState(false);
    const go = useCallback((id) => { scrollToId(id); setOpen(false); }, []);
    return (
        <header className="topbar">
            <button className="brand" onClick={() => go("top")} data-testid="brand-home-link"><span className="brand-mark">λ</span><span>LB<span className="muted">/</span>LAB</span></button>
            <nav className={open ? "nav-links open" : "nav-links"}>
                {navItems.map(([id, label]) => <button key={id} onClick={() => go(id)} data-testid={`nav-${id}-link`}>{label}</button>)}
            </nav>
            <button className="menu-button" onClick={() => setOpen((o) => !o)} aria-label="Toggle navigation" aria-expanded={open} data-testid="mobile-menu-button">{open ? <X /> : <Menu />}</button>
        </header>
    );
}
export default memo(Topbar);
