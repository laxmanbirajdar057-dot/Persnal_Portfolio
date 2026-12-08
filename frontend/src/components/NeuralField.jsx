import { memo, useRef } from "react";
import usePauseOffscreen from "./usePauseOffscreen";

const NODES = [[28, 24], [67, 18], [19, 65], [76, 62], [50, 50], [38, 78], [84, 36]];

// Pure CSS animation (transform / opacity / dash-offset): no JS per frame, and memoized so it
// never re-renders when unrelated state elsewhere in the page changes.
function NeuralField() {
    const ref = useRef(null);
    usePauseOffscreen(ref);
    return (
        <div ref={ref} className="neural-field" aria-label="Animated AI processing visualization" data-testid="neural-processing-visualization">
            <div className="field-orbit orbit-one" />
            <div className="field-orbit orbit-two" />
            <svg viewBox="0 0 100 100" className="neural-lines" aria-hidden="true">
                <g>
                    {NODES.map(([x, y], i) => <line key={i} x1="50" y1="50" x2={x} y2={y} />)}
                    {NODES.slice(0, 5).map(([x, y], i) => <circle key={i} cx={x} cy={y} r=".9" />)}
                </g>
            </svg>
            <div className="core-node"><span>λ</span><small>PROCESSING</small></div>
            {NODES.map(([x, y], i) => <i key={i} className="data-node" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * -0.7}s` }} />)}
            <div className="field-terminal"><span>SYS.AI / LIVE</span><b>latency 42ms</b><b>tokens 008,412</b><b>status: nominal</b></div>
        </div>
    );
}
export default memo(NeuralField);
