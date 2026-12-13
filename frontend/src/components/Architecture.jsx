import { memo, useEffect, useState } from "react";
import { ArrowRight, Play, RotateCcw } from "lucide-react";
import Reveal from "./Reveal";
import { architectures } from "@/constants/site";

function Architecture({ selectedArchId, onSelectArch }) {
    const activeArch = architectures.find((a) => a.id === selectedArchId) || architectures[0];
    const [selectedNodeId, setSelectedNodeId] = useState(activeArch.nodes[0].id);
    const [simIndex, setSimIndex] = useState(-1);

    useEffect(() => {
        setSelectedNodeId(activeArch.nodes[0].id);
        setSimIndex(-1);
    }, [activeArch]);

    useEffect(() => {
        if (simIndex < 0) return undefined;
        if (simIndex >= activeArch.nodes.length) {
            const doneTimer = setTimeout(() => setSimIndex(-1), 1200);
            return () => clearTimeout(doneTimer);
        }
        setSelectedNodeId(activeArch.nodes[simIndex].id);
        const stepTimer = setTimeout(() => setSimIndex((i) => i + 1), 620);
        return () => clearTimeout(stepTimer);
    }, [simIndex, activeArch.nodes]);

    const activeNode = activeArch.nodes.find((n) => n.id === selectedNodeId) || activeArch.nodes[0];

    return (
        <section id="architecture" className="section-pad arch-section">
            <Reveal>
                <div className="section-index">05 / SYSTEM ARCHITECTURE WORKBENCH</div>
                <div className="section-heading-row">
                    <h2>
                        Interactive
                        <br />
                        <span>control plane.</span>
                    </h2>
                    <p>
                        Explore how inputs, FastAPI services, vector retrieval, LLMs, AWS serverless primitives, and
                        observability connect. Click any component or run a trace simulation.
                    </p>
                </div>
            </Reveal>

            <div className="arch-workbench" data-testid="architecture-workbench">
                <div className="arch-toolbar">
                    <div className="arch-tabs" role="tablist" aria-label="System architectures">
                        {architectures.map((arch) => (
                            <button
                                key={arch.id}
                                role="tab"
                                aria-selected={arch.id === activeArch.id}
                                className={`arch-tab${arch.id === activeArch.id ? " is-active" : ""}`}
                                onClick={() => onSelectArch(arch.id)}
                                data-testid={`arch-tab-${arch.id}`}
                            >
                                <small>{arch.code}</small>
                                <span>{arch.title}</span>
                            </button>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="sim-button"
                        onClick={() => setSimIndex(simIndex >= 0 ? -1 : 0)}
                        data-testid="arch-simulate-button"
                    >
                        {simIndex >= 0 ? (
                            <>
                                <RotateCcw size={14} /> Reset Trace
                            </>
                        ) : (
                            <>
                                <Play size={14} /> Simulate Trace
                            </>
                        )}
                    </button>
                </div>

                <div className="arch-meta-strip">
                    <span>{activeArch.subtitle}</span>
                    <em>{activeArch.totalLatency}</em>
                </div>

                <div className="arch-flow" role="list" aria-label={`${activeArch.title} components`}>
                    {activeArch.nodes.map((node, idx) => {
                        const isSelected = node.id === activeNode.id;
                        const isSimulated = simIndex === idx;
                        return (
                            <div className="arch-node-wrap" key={node.id} role="listitem">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSimIndex(-1);
                                        setSelectedNodeId(node.id);
                                    }}
                                    className={`arch-node${isSelected ? " is-selected" : ""}${isSimulated ? " is-pulsing" : ""}`}
                                    data-testid={`arch-node-${node.id}`}
                                >
                                    <div className="arch-node-top">
                                        <span>{node.tag}</span>
                                        <small>{node.latency}</small>
                                    </div>
                                    <strong>{node.label}</strong>
                                </button>
                                {idx < activeArch.nodes.length - 1 && (
                                    <span
                                        className={`arch-arrow${simIndex === idx ? " is-active" : ""}`}
                                        aria-hidden="true"
                                    >
                                        <ArrowRight size={14} />
                                    </span>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="arch-inspector" data-testid="arch-inspector">
                    <div className="inspector-cell">
                        <span>SELECTED COMPONENT</span>
                        <strong>
                            {activeNode.label} <em>({activeNode.tag})</em>
                        </strong>
                    </div>
                    <div className="inspector-cell">
                        <span>RESPONSIBILITY</span>
                        <p>{activeNode.summary}</p>
                    </div>
                    <div className="inspector-cell">
                        <span>DATA CONTRACT / STAGE</span>
                        <b>{activeNode.io}</b>
                        <small>Stage budget: {activeNode.latency}</small>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default memo(Architecture);
