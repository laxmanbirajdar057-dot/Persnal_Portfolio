// ─────────────────────────────────────────────────────────────
//  EDIT ME — all portfolio content lives in this one file.
// ─────────────────────────────────────────────────────────────

// Contact + social links. Replace the placeholders with your real URLs.
export const contact = {
    email: "laxmanbirajdar057@gmail.com",
    linkedin: { url: "https://www.linkedin.com/in/laxman-birajdar/", label: "LinkedIn " },
    github: { url: "https://github.com/laxmanbirajdar057-dot", label: "GitHub " },
};

export const navItems = [
    ["about", "01 / ABOUT"],
    ["work", "02 / WORK"],
    ["lab", "03 / LAB"],
    ["journal", "04 / JOURNAL"],
    ["contact", "05 / CONTACT"],
];

export const heroSkills = ["Python", "Java", "SQL", "Spring Boot", "LLMs", "AWS", "Docker", "Git"];

export const interests = [
    ["01", "Artificial Intelligence", "LLMs, AI integrations, intelligent automation, and document processing."],
    ["02", "Software Engineering", "Backend development, REST APIs, databases, and system design."],
    ["03", "Cloud & Infrastructure", "AWS, Docker, Linux, CI/CD, and application deployment."],
];

export const skills = {
    "AI / INTELLIGENCE": ["Python", "LLM integration", "Prompt engineering", "OCR concepts", "AI API integration", "Document processing"],
    "BACKEND / SYSTEMS": ["Java", "Spring Boot", "REST APIs", "SQL", "Hibernate / JPA", "System design"],
    "CLOUD / DEVOPS": ["AWS", "EC2", "S3", "IAM", "Lambda", "Docker", "GitHub Actions", "Linux", "Git"],
    "TOOLS / DATA": ["MySQL", "PostgreSQL", "GitHub", "Postman", "VS Code"],
};

// `repo` / `demo`: leave null until a real URL exists. A button appears automatically once you fill one in.
export const projects = [
    { id: "01", name: "CodeSense", title: "AI Code Review Assistant", type: "SYSTEM / AI", repo: null, demo: null, glyph: "λ", input: "CODE", description: "A review loop that turns submitted code into clear, contextual engineering feedback.", tech: ["Java", "Spring Boot", "Gemini API", "Webhooks", "JWT"], details: { problem: "Code review feedback can be slow and inconsistent when teams are learning or moving quickly.", architecture: "GitHub webhook → Spring Boot API → asynchronous review worker → Gemini API → persisted findings.", choices: "A modular backend keeps webhook intake separate from model orchestration and response delivery.", implementation: "Designed around secure webhook intake, queued analysis, and structured findings that are easy to scan.", challenges: "Balancing useful model context with secure handling of submitted code.", learned: "AI value comes from the surrounding product architecture, not just the model call." } },
    { id: "02", name: "ApplyFlow", title: "Smart Job Tracker & Referral System", type: "PRODUCT / WORKFLOW", repo: null, demo: null, glyph: "↔", input: "CONTEXT", description: "A focused workspace for organizing job applications, referrals, documents, and next actions.", tech: ["Java", "Spring Boot", "MySQL", "Apache Tika", "Gemini API"], details: { problem: "Job searches spread context across documents, messages, deadlines, and fragmented notes.", architecture: "Spring Boot API → application and referral domain → document extraction → optional matching workflow.", choices: "A relational model supports status history, scheduled actions, and traceable application context.", implementation: "Planned around resume upload, structured extraction, match signals, analytics, and status reminders.", challenges: "Keeping AI-assisted matching transparent and useful instead of presenting it as a verdict.", learned: "Good automation reduces cognitive load while keeping the human in control." } },
    { id: "03", name: "Cloudline", title: "Two-Tier AWS Deployment", type: "INFRA / DELIVERY", repo: null, demo: null, glyph: "⇄", input: "COMMIT", description: "A containerized application deployment blueprint that makes delivery repeatable and observable.", tech: ["AWS", "Docker", "Compose", "GitHub Actions", "Ubuntu"], details: { problem: "Deployments become fragile when environment setup and release steps live only in memory.", architecture: "GitHub Actions → container registry → EC2 host → Docker Compose → application + database.", choices: "Containers create a consistent handoff between local development and the Linux server.", implementation: "Explored automated build, image publishing, server updates, and practical operational checks.", challenges: "Making the pipeline understandable while learning the moving parts of cloud delivery.", learned: "Infrastructure is a product surface too: clarity and repeatability matter." } },
];

// [number, title, summary, architecture line, tech[]]
export const experiments = [
    ["01", "Intelligent Document Processing", "Transform unstructured documents into validated, usable data.", "OCR → structured JSON → schema validation", ["OCR", "LLMs", "JSON", "Validation"]],
    ["02", "AI-Powered Workflow Automation", "Explore how models, APIs, rules, and automation reduce manual processes.", "Model → decision layer → API action → audit trail", ["APIs", "Rules", "Queues", "Automation"]],
    ["03", "LLM Application Architecture", "Map the systems around a model that make an intelligent product dependable.", "UI → backend → retrieval / tools → model → persistence", ["Backend", "Databases", "LLMs", "Observability"]],
];

// To add an article: append a { title, minutes, body: [paragraphs] } object. Keep `sample: true` until it is real.
export const articles = [
    { title: "Understanding how LLMs work", minutes: 6, sample: true },
    { title: "Building applications with Gemini API", minutes: 6, sample: true },
    { title: "OCR vs LLM-based document extraction", minutes: 6, sample: true },
    { title: "Deploying applications using Docker and AWS", minutes: 6, sample: true },
    { title: "Understanding AI automation architecture", minutes: 6, sample: true },
    { title: "Connecting AI models with backend systems", minutes: 6, sample: true },
].map((a) => ({
    ...a,
    body: a.body || [
        "This is a sample reading interface — a place for Laxman to add researched notes, architectural sketches, and practical lessons as the work evolves.",
        "The strongest systems connect clear inputs, thoughtful orchestration, validation, and a useful human outcome. This note is intentionally labelled as sample content.",
    ],
}));

export const timeline = [
    ["2023 — PRESENT", "Junior Associate — Data Processor", "Building transferable engineering habits through accuracy, structured data processing, workflow understanding, and operational discipline. Confidential company and project details intentionally omitted."],
    ["EDUCATION", "Bachelor of Engineering", "Electronics and Telecommunication. An engineering foundation now expanding into Artificial Intelligence, backend systems, cloud infrastructure, and automation."],
];

export const terminalCommands = {
    help: "commands: about / skills / projects / contact",
    about: "Laxman Birajdar — emerging AI engineer exploring intelligent systems.",
    skills: "Python · Java · LLMs · Spring Boot · AWS · Docker",
    projects: "CodeSense · ApplyFlow · Cloudline",
    contact: "scrolling you to the contact channel...",
};
