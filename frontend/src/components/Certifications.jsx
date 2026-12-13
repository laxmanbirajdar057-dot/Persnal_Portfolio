import { memo } from "react";
import { Award, BookOpen, ExternalLink } from "lucide-react";
import Reveal from "./Reveal";
import { earnedCertifications, learningTracks } from "@/constants/site";

function Certifications() {
    return (
        <section id="certifications" className="section-pad cert-section">
            <Reveal>
                <div className="section-index">06 / CERTIFICATIONS &amp; CONTINUOUS LEARNING</div>
                <div className="section-heading-row">
                    <h2>
                        Verified skills
                        <br />
                        <span>&amp; learning tracks.</span>
                    </h2>
                    <p>
                        Structured preparation across AWS cloud services, Python systems, Generative AI, and DevOps.
                        Only genuinely earned credentials are listed as completed.
                    </p>
                </div>
            </Reveal>

            {earnedCertifications.length > 0 && (
                <div className="earned-grid">
                    {earnedCertifications.map((cert) => (
                        <article className="cert-card is-earned" key={cert.title}>
                            <div className="cert-top">
                                <span>
                                    <Award size={14} /> EARNED CERTIFICATION
                                </span>
                                <small>{cert.date}</small>
                            </div>
                            <h3>{cert.title}</h3>
                            <p>{cert.issuer}</p>
                            {cert.credentialUrl && (
                                <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="text-link">
                                    Verify credential <ExternalLink size={14} />
                                </a>
                            )}
                        </article>
                    ))}
                </div>
            )}

            <div className="learning-grid">
                {learningTracks.map((track, idx) => (
                    <Reveal key={track.category} delay={idx * 0.06}>
                        <article className="cert-card" data-testid={`learning-track-${idx + 1}`}>
                            <div className="cert-top">
                                <span>
                                    <BookOpen size={14} /> {track.status.toUpperCase()}
                                </span>
                                <small>0{idx + 1}</small>
                            </div>
                            <h3>{track.category}</h3>
                            <ul className="cert-list">
                                {track.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </article>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}

export default memo(Certifications);
