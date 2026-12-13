import { memo, useEffect, useRef, useState } from "react";
import usePauseOffscreen from "./usePauseOffscreen";

// Coordinates inside 100x100 SVG space matching the Amber + Ice-Blue neural schematic
const AMBER_NODES = [
    [22, 34],
    [76, 26],
    [32, 74],
    [72, 68],
];
const ICE_NODES = [
    [14, 52],
    [86, 48],
    [48, 16],
    [54, 84],
];

function NeuralField() {
    const ref = useRef(null);
    const [latency, setLatency] = useState(42);
    usePauseOffscreen(ref);

    // Subtle realistic latency pulse (40-44ms) when visible
    useEffect(() => {
        const timer = setInterval(() => {
            if (ref.current?.dataset.paused === "true") return;
            setLatency(40 + Math.floor(Math.random() * 5));
        }, 2800);
        return () => clearInterval(timer);
    }, []);

    return (
        <div
            ref={ref}
            className="neural-field"
            aria-label="Animated AI processing visualization"
            data-testid="neural-processing-visualization"
        >
            <div className="nf-header">
                <span>NEURAL PROCESSING ENVIRONMENT v.02.24</span>
                <span className="nf-status">
                    <i className="ice-dot" /> SYS_ONLINE // 01
                </span>
            </div>

            <div className="nf-stage">
                <div className="field-orbit orbit-one" />
                <div className="field-orbit orbit-two" />
                <div className="field-orbit orbit-three" />

                <svg viewBox="0 0 100 100" className="neural-lines" aria-hidden="true">
                    <g>
                        {AMBER_NODES.map(([x, y], i) => (
                            <line key={`a-${i}`} x1="50" y1="50" x2={x} y2={y} className="line-amber" />
                        ))}
                        {ICE_NODES.map(([x, y], i) => (
                            <line key={`i-${i}`} x1="50" y1="50" x2={x} y2={y} className="line-ice" />
                        ))}
                        <line x1="22" y1="34" x2="14" y2="52" className="line-ice" />
                        <line x1="76" y1="26" x2="86" y2="48" className="line-amber" />
                        <line x1="32" y1="74" x2="54" y2="84" className="line-ice" />
                        {AMBER_NODES.map(([x, y], i) => (
                            <circle key={`ca-${i}`} cx={x} cy={y} r="1.2" className="dot-amber" />
                        ))}
                        {ICE_NODES.map(([x, y], i) => (
                            <circle key={`ci-${i}`} cx={x} cy={y} r="1.1" className="dot-ice" />
                        ))}
                    </g>
                </svg>

                <span className="nf-callout nf-callout-tr">NODE_CORE // λ</span>
                <span className="nf-callout nf-callout-bl">AGENT_ORCHESTRATOR</span>
                <span className="nf-callout nf-callout-br">LATENCY_TEST_01</span>

                <div className="core-node">
                    <span>λ</span>
                </div>

                {AMBER_NODES.map(([x, y], i) => (
                    <i
                        key={`da-${i}`}
                        className="data-node data-node-amber"
                        style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * -0.8}s` }}
                    />
                ))}
                {ICE_NODES.map(([x, y], i) => (
                    <i
                        key={`di-${i}`}
                        className="data-node data-node-ice"
                        style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * -1.1}s` }}
                    />
                ))}
            </div>

            <div className="field-terminal">
                <span>SYS.AI / LIVE</span>
                <b>latency {latency}ms</b>
                <b>tokens 008,412</b>
                <b>status: nominal</b>
            </div>
        </div>
    );
}

export default memo(NeuralField);
