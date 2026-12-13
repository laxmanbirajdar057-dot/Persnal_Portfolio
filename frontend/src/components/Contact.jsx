import { memo, useState } from "react";
import axios from "axios";
import { Download, Github, Linkedin, Mail, Send } from "lucide-react";
import Reveal from "./Reveal";
import { contact, profile } from "@/constants/site";

const API = process.env.REACT_APP_BACKEND_URL ? `${process.env.REACT_APP_BACKEND_URL}/api` : null;
const EMPTY = { name: "", email: "", subject: "", message: "" };

function ContactForm() {
    const [form, setForm] = useState(EMPTY);
    const [status, setStatus] = useState("");
    const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        if (!API) {
            const body = `${form.message}\n\n— ${form.name} (${form.email})`;
            window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
                form.subject
            )}&body=${encodeURIComponent(body)}`;
            setStatus("mailto");
            return;
        }
        setStatus("sending");
        try {
            await axios.post(`${API}/contact`, form, { timeout: 12000 });
            setStatus("sent");
            setForm(EMPTY);
        } catch {
            setStatus("error");
        }
    };

    return (
        <form className="contact-form" onSubmit={submit}>
            <label>
                Name
                <input
                    name="name"
                    required
                    minLength="2"
                    value={form.name}
                    onChange={update}
                    placeholder="Your name"
                    autoComplete="name"
                    data-testid="contact-name-input"
                />
            </label>
            <label>
                Email
                <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={update}
                    placeholder="you@company.com"
                    autoComplete="email"
                    data-testid="contact-email-input"
                />
            </label>
            <label>
                Subject
                <input
                    name="subject"
                    required
                    value={form.subject}
                    onChange={update}
                    placeholder="AI Engineer opportunity or project inquiry"
                    data-testid="contact-subject-input"
                />
            </label>
            <label>
                Message
                <textarea
                    name="message"
                    required
                    minLength="10"
                    value={form.message}
                    onChange={update}
                    placeholder="Share a brief note about the role or workflow..."
                    data-testid="contact-message-input"
                />
            </label>
            <div className="form-footer">
                <button
                    className="button button-primary"
                    type="submit"
                    disabled={status === "sending"}
                    data-testid="contact-submit-button"
                >
                    {status === "sending" ? "Sending..." : "Send message"} <Send size={16} />
                </button>
                <a className="email-fallback" href={`mailto:${contact.email}`} data-testid="contact-email-fallback">
                    or open email client
                </a>
            </div>
            <div aria-live="polite">
                {status === "sent" && (
                    <p className="form-feedback success" data-testid="contact-success-message">
                        Message saved — thanks for reaching out.
                    </p>
                )}
                {status === "mailto" && (
                    <p className="form-feedback success" data-testid="contact-mailto-message">
                        Opening your email client — just hit send.
                    </p>
                )}
                {status === "error" && (
                    <p className="form-feedback error" data-testid="contact-error-message">
                        Could not save right now. Please use the email link directly.
                    </p>
                )}
            </div>
        </form>
    );
}

function Contact() {
    return (
        <section id="contact" className="section-pad contact-section">
            <Reveal>
                <div className="section-index">09 / OPEN CHANNEL</div>
                <div className="contact-layout">
                    <div>
                        <h2>
                            Let&apos;s build
                            <br />
                            <span>intelligent systems.</span>
                        </h2>
                        <p>{contact.closing}</p>
                        <div className="contact-links">
                            <a href={`mailto:${contact.email}`} data-testid="contact-email-link">
                                <Mail size={16} /> {contact.email}
                            </a>
                            <a href={contact.linkedin.url} target="_blank" rel="noreferrer" data-testid="contact-linkedin-link">
                                <Linkedin size={16} /> {contact.linkedin.label}
                            </a>
                            <a href={contact.github.url} target="_blank" rel="noreferrer" data-testid="contact-github-link">
                                <Github size={16} /> {contact.github.label}
                            </a>
                            <a href={profile.resumeUrl} download="Laxman_Birajdar_Resume.pdf" data-testid="contact-resume-link">
                                <Download size={16} /> Download Resume (PDF)
                            </a>
                        </div>
                    </div>
                    <ContactForm />
                </div>
            </Reveal>
        </section>
    );
}

export default memo(Contact);
