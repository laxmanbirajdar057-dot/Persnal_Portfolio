import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
    return (
        <div className="site-shell is-ready not-found" data-testid="not-found-page">
            <div className="ambient ambient-a"><i /></div><div className="ambient ambient-b"><i /></div>
            <main className="nf-inner">
                <div className="eyebrow"><span className="pulse-dot" /> ERROR 404 / SIGNAL LOST</div>
                <h1><span>Page not</span><span className="outline-line">found.</span></h1>
                <p className="hero-lede">This route doesn&apos;t exist in the lab. The link may be broken, or the experiment was never shipped.</p>
                <Link className="button button-primary" to="/" data-testid="not-found-home-link">Return to LB/LAB <ArrowUpRight size={17} /></Link>
            </main>
        </div>
    );
}
