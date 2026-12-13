import { memo, useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";
import { profile, terminalCommands } from "@/constants/site";
import { scrollToId } from "@/lib/scroll";

function Terminal() {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("type help to inspect the workbench interface");

    const run = (e) => {
        e.preventDefault();
        const cmd = input.toLowerCase().trim();
        setOutput(
            Object.hasOwn(terminalCommands, cmd)
                ? terminalCommands[cmd]
                : `command not found: ${cmd || "_"} (try: help)`
        );
        if (["about", "skills", "experience", "projects", "architecture", "education", "blog", "contact"].includes(cmd)) {
            scrollToId(cmd);
        } else if (cmd === "resume") {
            const link = document.createElement("a");
            link.href = profile.resumeUrl;
            link.download = "Laxman_Birajdar_Resume.pdf";
            link.click();
        }
        setInput("");
    };

    return (
        <section className="terminal-section section-pad">
            <div className="terminal-window">
                <div className="terminal-bar">
                    <span>
                        <TerminalIcon size={14} /> LB-LAB / WORKBENCH SHELL
                    </span>
                    <span>interactive cli · ctrl+k supported</span>
                </div>
                <div className="terminal-content">
                    <div className="terminal-history" aria-live="polite">
                        <span>$ guest@lb-lab:~$ {output}</span>
                    </div>
                    <form onSubmit={run}>
                        <span>$</span>
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="try: help, projects, architecture, resume"
                            aria-label="Terminal command"
                            autoComplete="off"
                            spellCheck="false"
                            data-testid="terminal-command-input"
                        />
                    </form>
                </div>
            </div>
        </section>
    );
}

export default memo(Terminal);
