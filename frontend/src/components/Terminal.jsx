import { memo, useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { terminalCommands } from "@/constants/site";
import { scrollToId } from "@/lib/scroll";

// Owns its own input state, so typing here re-renders only this component (not the whole page).
function Terminal() {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("type help to inspect the interface");
    const run = (e) => {
        e.preventDefault();
        const cmd = input.toLowerCase().trim();
        // Object.hasOwn: typing "constructor" or "toString" must not resolve to Object.prototype members.
        setOutput(Object.hasOwn(terminalCommands, cmd) ? terminalCommands[cmd] : `command not found: ${cmd || "_"}`);
        if (cmd === "contact") scrollToId("contact");
        setInput("");
    };
    return (
        <section className="terminal-section section-pad">
            <div className="terminal-window">
                <div className="terminal-bar"><span><TerminalIcon size={14} /> LB-LAB / INTERFACE</span><span>interactive shell</span></div>
                <div className="terminal-content">
                    <div className="terminal-history" aria-live="polite"><span>$ guest@lablab:~$ {output}</span></div>
                    <form onSubmit={run}><span>$</span><input value={input} onChange={(e) => setInput(e.target.value)} placeholder="try: help" aria-label="Terminal command" autoComplete="off" spellCheck="false" data-testid="terminal-command-input" /></form>
                </div>
            </div>
        </section>
    );
}
export default memo(Terminal);
