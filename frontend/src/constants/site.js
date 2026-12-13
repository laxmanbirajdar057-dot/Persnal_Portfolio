// ─────────────────────────────────────────────────────────────────────────────
//  PORTFOLIO DATA SOURCE — All sections read from this file.
//  Keep project statuses & certifications honest until completed/earned.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
    name: "Laxman Birajdar",
    brand: "LB/LAB",
    roleLine: "AI Engineer | Generative AI | Python | AWS | AI Automation",
    shortTitle: "AI Engineer | GenAI | Python | AWS",
    eyebrow: "AI ENGINEER · GENERATIVE AI · PYTHON · AWS",
    location: "Mumbai, India",
    resumeUrl: "/Laxman_Birajdar_Resume.pdf",
    intro:
        "Electronics and Telecommunication Engineering graduate transitioning into AI Engineering, with practical exposure to Python, AWS, LLM integrations, and AI-powered automation workflows.",
    focusStatement:
        "Focused on building intelligent applications, automating business processes, integrating Large Language Models, and deploying reliable AI solutions on cloud infrastructure.",
};

export const contact = {
    email: "laxmanbirajdar057@gmail.com",
    linkedin: { url: "https://www.linkedin.com/in/laxman-birajdar/", label: "LinkedIn" },
    github: { url: "https://github.com/laxmanbirajdar057-dot", label: "GitHub" },
    closing:
        "Open to entry-level AI Engineer, Generative AI, LLMOps, and Cloud Automation opportunities. Feel free to reach out to discuss projects, engineering roles, or collaborations.",
};

export const navItems = [
    ["about", "01 / ABOUT"],
    ["skills", "02 / SKILLS"],
    ["experience", "03 / EXPERIENCE"],
    ["projects", "04 / PROJECTS"],
    ["architecture", "05 / ARCHITECTURE"],
    ["blog", "06 / BLOG"],
    ["contact", "07 / CONTACT"],
];

export const workbenchSections = [
    { id: "top", code: "00", label: "Overview" },
    { id: "about", code: "01", label: "About Me" },
    { id: "skills", code: "02", label: "Tech Skills" },
    { id: "experience", code: "03", label: "Experience" },
    { id: "projects", code: "04", label: "Projects (5)" },
    { id: "architecture", code: "05", label: "Architecture" },
    { id: "certifications", code: "06", label: "Learning" },
    { id: "education", code: "07", label: "Education" },
    { id: "blog", code: "08", label: "Tech Blog" },
    { id: "contact", code: "09", label: "Contact" },
];

export const heroSkills = ["Python", "OpenAI API", "FastAPI", "LangChain", "AWS", "Docker"];

export const careerInterests = [
    ["01", "AI & Generative AI Engineering", "Designing LLM-powered applications, structured extraction pipelines, and context-aware retrieval systems."],
    ["02", "AI Agents & Workflow Automation", "Connecting Python backends, tool-calling graphs, and business APIs to reduce manual operational effort."],
    ["03", "LLMOps, MLOps & Cloud Engineering", "Deploying containerized AI services on AWS with observability, latency tracking, and reliable evaluation loops."],
];

// Skill maturity levels: "working" | "familiar" | "learning"
export const skillMaturityMeta = {
    working: { label: "Currently Working With", short: "WORKING", tone: "amber" },
    familiar: { label: "Familiar With", short: "FAMILIAR", tone: "ice" },
    learning: { label: "Currently Learning", short: "LEARNING", tone: "muted" },
};

export const skills = {
    "Programming": [
        { name: "Python", level: "working" },
        { name: "SQL", level: "working" },
        { name: "Bash", level: "familiar" },
    ],
    "AI / Machine Learning": [
        { name: "Large Language Models (LLMs)", level: "working" },
        { name: "Prompt Engineering", level: "working" },
        { name: "Structured Output Generation", level: "working" },
        { name: "Retrieval-Augmented Generation (RAG)", level: "familiar" },
        { name: "AI Agents", level: "learning" },
        { name: "LLM Evaluation", level: "learning" },
    ],
    "AI Frameworks & Tools": [
        { name: "FastAPI", level: "working" },
        { name: "LangChain", level: "familiar" },
        { name: "Streamlit", level: "familiar" },
        { name: "LangGraph", level: "learning" },
    ],
    "LLM Providers": [
        { name: "OpenAI API", level: "working" },
        { name: "Anthropic Claude", level: "familiar" },
        { name: "AWS Bedrock", level: "learning" },
    ],
    "Databases & Vectors": [
        { name: "PostgreSQL", level: "familiar" },
        { name: "MySQL", level: "familiar" },
        { name: "Vector Databases", level: "familiar" },
        { name: "FAISS", level: "familiar" },
        { name: "ChromaDB", level: "familiar" },
    ],
    "Cloud (AWS)": [
        { name: "AWS EC2", level: "familiar" },
        { name: "AWS S3", level: "familiar" },
        { name: "AWS Lambda", level: "familiar" },
        { name: "AWS IAM", level: "familiar" },
        { name: "AWS CloudWatch", level: "learning" },
        { name: "API Gateway", level: "learning" },
    ],
    "DevOps & Infrastructure": [
        { name: "Git", level: "working" },
        { name: "GitHub", level: "working" },
        { name: "Docker", level: "familiar" },
        { name: "GitHub Actions", level: "familiar" },
        { name: "CI/CD", level: "familiar" },
        { name: "Terraform", level: "learning" },
        { name: "Kubernetes", level: "learning" },
    ],
    "Monitoring & LLMOps": [
        { name: "LangSmith", level: "learning" },
        { name: "Prometheus", level: "learning" },
        { name: "Grafana", level: "learning" },
    ],
};

export const experience = [
    {
        id: "exp-01",
        period: "CURRENT ROLE",
        company: "AffinityX / Affinity Express",
        role: "Junior Associate – Data Processor",
        location: "India",
        summary:
            "Working inside operational data processing workflows while actively building skills in Python automation, AI-assisted document extraction, and cloud architecture.",
        highlights: [
            "Understanding AI-powered purchase order automation workflows and end-to-end document intake.",
            "Working with Python-based data processing systems for reliable operational output.",
            "Exploring LLM-powered information extraction for semi-structured business documents.",
            "Understanding structured JSON generation, schema discipline, and validation checks.",
            "Learning cloud-based application architecture and scalable service integration.",
            "Understanding purchase order processing and real-world business workflow automation.",
        ],
        tags: ["Python", "Data Processing", "PO Automation", "JSON Validation", "LLM Workflows"],
    },
];

export const education = [
    {
        id: "edu-01",
        degree: "Bachelor of Engineering (B.E.)",
        field: "Electronics and Telecommunication Engineering",
        institution: "Rajiv Gandhi Institute of Technology, Mumbai",
        focus:
            "Built strong analytical, signal-processing, and systems fundamentals now applied directly to software architecture, AI engineering, and cloud systems.",
    },
    {
        id: "edu-02",
        degree: "Diploma in Engineering",
        field: "Electronics Engineering",
        institution: "Government Polytechnic Mumbai",
        focus:
            "Hands-on technical foundation in electronics, structured problem-solving, hardware-software logic, and disciplined troubleshooting.",
    },
];

// `status`: "Proposed" | "In Progress" | "Planned" | "Completed"
// `repo` & `demo`: leave null until real URLs exist; buttons reflect availability honestly.
export const projects = [
    {
        id: "01",
        slug: "po-processing",
        archId: "po-pipeline",
        name: "Intelligent Purchase Order Processing System",
        category: "DOCUMENT AI / EXTRACTION",
        status: "Proposed",
        glyph: "λ",
        inputLabel: "PDF_PO",
        outputLabel: "VALID_JSON",
        description:
            "An AI-powered purchase order processing solution designed to extract structured line-item information from purchase order documents and automate downstream validation.",
        tech: ["Python", "OpenAI API", "OCR", "FastAPI", "PostgreSQL", "AWS"],
        features: [
            "PDF document ingestion & OCR preprocessing",
            "Automated vendor, date, and line-item extraction",
            "Product and item identification mapping",
            "Strict structured JSON schema output",
            "Validation rules & exception error handling",
            "Automated workflow handoff to persistence",
        ],
        details: {
            problem:
                "Purchase order documents arrive in inconsistent PDF layouts, making manual entry slow and prone to transcription errors.",
            solution:
                "Combine OCR text/layout extraction with an LLM structured-output layer backed by FastAPI validation and PostgreSQL storage.",
            architecture:
                "PDF Upload → OCR / Text Parser → FastAPI Service → OpenAI Structured JSON → Schema Validation → PostgreSQL + AWS S3 Archive",
            technologies:
                "Python, FastAPI, OpenAI API (JSON Schema), OCR (Tesseract/PyMuPDF), PostgreSQL, AWS S3.",
            challenges:
                "Handling noisy OCR scans, varying multi-page table structures, and ensuring zero unvalidated schema drift reaches the database.",
        },
        sampleInspection: {
            raw: "PURCHASE ORDER #PO-2026-041\nVendor: Apex Industrial Supplies\nDate: 2026-11-18\nItem 1: Thermal Sensor Module x 10 @ $24.00\nItem 2: DIN Rail PSU 24V x 04 @ $45.00\nTotal: $420.00",
            json: `{
  "po_number": "PO-2026-041",
  "vendor": "Apex Industrial Supplies",
  "currency": "USD",
  "line_items": [
    { "sku_desc": "Thermal Sensor Module", "qty": 10, "unit_price": 24.00 },
    { "sku_desc": "DIN Rail PSU 24V", "qty": 4, "unit_price": 45.00 }
  ],
  "total_amount": 420.00,
  "validation_status": "schema_verified"
}`,
        },
        repo: null,
        demo: null,
    },
    {
        id: "02",
        slug: "rag-assistant",
        archId: "rag-pipeline",
        name: "RAG-Based Document Assistant",
        category: "RETRIEVAL / GENAI",
        status: "Planned",
        glyph: "◈",
        inputLabel: "DOCS",
        outputLabel: "CITED_QA",
        description:
            "A Retrieval-Augmented Generation workspace that ingests technical PDFs, indexes semantic chunks into a vector store, and answers questions with source citations.",
        tech: ["Python", "LangChain", "OpenAI API", "FAISS", "ChromaDB", "Streamlit"],
        features: [
            "Multi-PDF upload & parsing pipeline",
            "Token-aware recursive text chunking",
            "Dense vector embedding generation",
            "FAISS / ChromaDB similarity retrieval",
            "Context-aware grounded answering",
            "Page & chunk source attribution",
        ],
        details: {
            problem:
                "General-purpose LLMs lack visibility into private technical manuals and can hallucinate when queried without document context.",
            solution:
                "Build a grounded RAG pipeline that retrieves top-K relevant document chunks before prompting the LLM and attaches citations.",
            architecture:
                "Document Upload → Text Extraction → Chunking → Embeddings → FAISS / ChromaDB → Retriever → LLM → Cited Response",
            technologies:
                "Python, LangChain, OpenAI Embeddings & Chat API, FAISS / ChromaDB, Streamlit UI.",
            challenges:
                "Tuning chunk size and overlap for tables/code blocks while keeping retrieved context concise and avoiding citation drift.",
        },
        repo: null,
        demo: null,
    },
    {
        id: "03",
        slug: "agent-automation",
        archId: "llm-app",
        name: "AI Agent Automation System",
        category: "AGENTS / ORCHESTRATION",
        status: "Planned",
        glyph: "⇄",
        inputLabel: "TASK",
        outputLabel: "EXEC_LOG",
        description:
            "A stateful multi-step agent workflow built around explicit tool-calling graphs, API integrations, retries, and human-in-the-loop approval checkpoints.",
        tech: ["Python", "LangGraph", "LLM APIs", "FastAPI"],
        features: [
            "Typed tool-calling execution nodes",
            "Multi-step stateful workflow graph",
            "External REST API integrations",
            "Structured retry & fallback error handling",
            "Human-in-the-loop (HITL) approval gates",
            "Step-by-step execution audit log",
        ],
        details: {
            problem:
                "Single-shot prompts break down on multi-step operational workflows that require branching logic, external API calls, and safe human sign-off.",
            solution:
                "Model the workflow as an explicit LangGraph state machine where risky actions pause for human-in-the-loop confirmation.",
            architecture:
                "User Task → FastAPI Trigger → LangGraph Planner → Tool Execution Nodes → HITL Gate → External API + Audit Store",
            technologies:
                "Python, LangGraph, FastAPI, OpenAI / Anthropic tool-calling APIs.",
            challenges:
                "Preventing infinite agent loops, enforcing deterministic tool schemas, and resuming paused graph state cleanly after approval.",
        },
        repo: null,
        demo: null,
    },
    {
        id: "04",
        slug: "aws-serverless-ai",
        archId: "cloud-ai",
        name: "AI Application on AWS",
        category: "CLOUD / SERVERLESS",
        status: "Planned",
        glyph: "☁",
        inputLabel: "EVENT",
        outputLabel: "CLOUD_LOG",
        description:
            "An event-driven serverless AI backend blueprint leveraging AWS API Gateway, Lambda, S3, DynamoDB, and CloudWatch for scalable request handling and telemetry.",
        tech: ["AWS Lambda", "API Gateway", "S3", "DynamoDB", "CloudWatch", "Python"],
        features: [
            "Serverless REST endpoint via API Gateway",
            "Event-driven Python Lambda handlers",
            "Document object storage in S3",
            "Low-latency state metadata in DynamoDB",
            "Structured logs & alarms in CloudWatch",
            "Least-privilege IAM role boundaries",
        ],
        details: {
            problem:
                "Running always-on GPU or backend instances for sporadic AI automation workloads introduces unnecessary cloud cost and ops overhead.",
            solution:
                "Design an event-driven serverless architecture that scales from zero while keeping requests, artifacts, and errors observable in CloudWatch.",
            architecture:
                "Client Request → API Gateway → AWS Lambda (Python) → Bedrock / LLM API → DynamoDB & S3 → CloudWatch",
            technologies:
                "Python, AWS Lambda, Amazon API Gateway, S3, DynamoDB, AWS IAM, CloudWatch.",
            challenges:
                "Managing Lambda cold starts, API Gateway timeout limits for slower LLM responses, and idempotent event retries.",
        },
        repo: null,
        demo: null,
    },
    {
        id: "05",
        slug: "llm-monitoring",
        archId: "llm-app",
        name: "LLM Monitoring & Evaluation Dashboard",
        category: "LLMOPS / OBSERVABILITY",
        status: "Planned",
        glyph: "◎",
        inputLabel: "TRACES",
        outputLabel: "METRICS",
        description:
            "An observability blueprint for tracking LLM response latency, token consumption, API failure rates, and structured prompt evaluation runs.",
        tech: ["Python", "PostgreSQL", "LangSmith", "Prometheus", "Grafana"],
        features: [
            "End-to-end LLM latency percentile tracking",
            "Prompt & completion token usage accounting",
            "API error rate & timeout monitoring",
            "Automated response quality evaluation runs",
            "PostgreSQL trace metadata persistence",
            "Grafana time-series alerting dashboards",
        ],
        details: {
            problem:
                "Without tracing and token telemetry, AI applications suffer silent quality regressions, latency spikes, and unpredictable API costs.",
            solution:
                "Instrument LLM calls to emit trace spans and token metrics into LangSmith, Prometheus, and PostgreSQL for Grafana visualization.",
            architecture:
                "LLM App → Trace Middleware → LangSmith + Prometheus Exporter → PostgreSQL + Grafana Dashboard",
            technologies:
                "Python, PostgreSQL, LangSmith, Prometheus, Grafana.",
            challenges:
                "Balancing deep trace visibility with PII redaction and lightweight instrumentation overhead.",
        },
        repo: null,
        demo: null,
    },
];

// Interactive System Architecture Workbench Diagrams
export const architectures = [
    {
        id: "llm-app",
        code: "ARCH_01",
        title: "LLM Application Pipeline",
        subtitle: "End-to-end backend request, structured model orchestration, validation, and persistence.",
        totalLatency: "~42ms app overhead + model inference",
        nodes: [
            { id: "user", label: "User", tag: "INPUT", latency: "0ms", summary: "Submits document, prompt, or workflow trigger via web client.", io: "HTTPS JSON / Multipart File" },
            { id: "frontend", label: "Frontend UI", tag: "CLIENT", latency: "4ms", summary: "React interface handling validation, streaming state, and structured display.", io: "Validated Client Payload" },
            { id: "fastapi", label: "FastAPI", tag: "API GATE", latency: "11ms", summary: "Async Python API enforcing Pydantic schemas, auth, and rate limits.", io: "Typed Request Context" },
            { id: "llm", label: "LLM API", tag: "MODEL", latency: "Model", summary: "OpenAI / Claude / Bedrock call with system instructions and JSON schema.", io: "Structured Completion" },
            { id: "processing", label: "Processing", tag: "VERIFY", latency: "8ms", summary: "Schema validation, business rules, fallback retries, and sanitization.", io: "Verified Domain Object" },
            { id: "database", label: "Database", tag: "STORE", latency: "12ms", summary: "PostgreSQL persists records, audit logs, and token telemetry.", io: "Committed Row + Trace ID" },
            { id: "response", label: "Response", tag: "OUTPUT", latency: "7ms", summary: "Deterministic JSON response returned cleanly to the user interface.", io: "200 OK Structured Payload" },
        ],
    },
    {
        id: "rag-pipeline",
        code: "ARCH_02",
        title: "RAG Document Pipeline",
        subtitle: "Document ingestion, semantic indexing, vector retrieval, and citation-grounded generation.",
        totalLatency: "Ingestion (async) + Retrieval (~35ms)",
        nodes: [
            { id: "upload", label: "Doc Upload", tag: "INGEST", latency: "6ms", summary: "Accepts PDF or text documents with file-type and size checks.", io: "Raw PDF Stream" },
            { id: "extract", label: "Extraction", tag: "PARSE", latency: "14ms", summary: "Extracts clean text, page numbers, and section boundaries.", io: "Page-Indexed Text" },
            { id: "chunk", label: "Chunking", tag: "SPLIT", latency: "5ms", summary: "Splits text into overlapping semantic windows preserving metadata.", io: "Token-Bounded Chunks" },
            { id: "embed", label: "Embeddings", tag: "VECTOR", latency: "18ms", summary: "Converts text chunks into dense numerical vectors via embedding model.", io: "Float32 Vectors" },
            { id: "vectordb", label: "Vector DB", tag: "FAISS/CHROMA", latency: "9ms", summary: "Indexes vectors and metadata for fast approximate nearest-neighbor search.", io: "Indexed Vector Store" },
            { id: "retriever", label: "Retriever", tag: "SEARCH", latency: "8ms", summary: "Matches user query embedding against top-K relevant source chunks.", io: "Top-K Context Snippets" },
            { id: "rag-llm", label: "LLM", tag: "SYNTH", latency: "Model", summary: "Generates answer strictly conditioned on retrieved chunks and citations.", io: "Grounded Draft" },
            { id: "rag-out", label: "Response", tag: "CITED", latency: "4ms", summary: "Returns answer with verifiable document page references.", io: "Answer + Source Citations" },
        ],
    },
    {
        id: "cloud-ai",
        code: "ARCH_03",
        title: "Cloud AI Serverless (AWS)",
        subtitle: "Event-driven serverless deployment pattern with IAM isolation and CloudWatch telemetry.",
        totalLatency: "~38ms AWS routing + model call",
        nodes: [
            { id: "req", label: "User Request", tag: "CLIENT", latency: "0ms", summary: "Client sends authenticated API request over TLS.", io: "HTTPS POST" },
            { id: "apigw", label: "API Gateway", tag: "AWS EDGE", latency: "12ms", summary: "Throttles traffic, validates request shape, and routes to Lambda.", io: "Gateway Event" },
            { id: "lambda", label: "AWS Lambda", tag: "COMPUTE", latency: "15ms", summary: "Stateless Python runtime orchestrating prompts and IAM-scoped SDK calls.", io: "Invoked Payload" },
            { id: "aiservice", label: "AI Service", tag: "BEDROCK/API", latency: "Model", summary: "Managed LLM endpoint (AWS Bedrock or external LLM API via Secrets).", io: "Model Output" },
            { id: "ddb", label: "DynamoDB / S3", tag: "STATE", latency: "7ms", summary: "Persists request state in DynamoDB and artifacts in S3.", io: "Stored Record" },
            { id: "cw", label: "CloudWatch", tag: "OBSERVE", latency: "4ms", summary: "Captures structured JSON logs, latency metrics, and error alarms.", io: "Telemetry Stream" },
        ],
    },
    {
        id: "po-pipeline",
        code: "ARCH_04",
        title: "PO Extraction & Validation",
        subtitle: "Structured purchase order automation flow turning raw PDFs into validated relational data.",
        totalLatency: "End-to-end async document pipeline",
        nodes: [
            { id: "pdf", label: "PO Document", tag: "PDF/SCAN", latency: "5ms", summary: "Incoming supplier purchase order PDF uploaded or queued from S3.", io: "Binary PDF" },
            { id: "ocr", label: "OCR / Parser", tag: "EXTRACT", latency: "19ms", summary: "Extracts raw text blocks, line items, and table layout cues.", io: "Extracted Text" },
            { id: "po-llm", label: "LLM Extractor", tag: "SCHEMA", latency: "Model", summary: "Maps extracted text into strict vendor, SKU, quantity, and total JSON.", io: "Candidate JSON" },
            { id: "validate", label: "Validator", tag: "PYDANTIC", latency: "4ms", summary: "Verifies arithmetic totals, required keys, and flags low-confidence items.", io: "Validated / Flagged" },
            { id: "pg", label: "PostgreSQL", tag: "COMMIT", latency: "9ms", summary: "Stores verified PO records and routes exceptions for human review.", io: "Committed PO Record" },
        ],
    },
];

// Certifications & Learning — Only display actually earned certifications; keep learning tracks honest & extensible.
export const earnedCertifications = [
    // Add earned certificates here as you complete them:
    // { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", date: "YYYY-MM", credentialUrl: "https://..." }
];

export const learningTracks = [
    {
        category: "AWS Certifications Track",
        status: "Active Track",
        items: ["AWS Cloud Practitioner fundamentals", "AWS Solutions Architect & Serverless AI patterns (EC2, S3, Lambda, IAM, Bedrock)"],
    },
    {
        category: "Python & Backend Engineering",
        status: "Ongoing Practice",
        items: ["Production Python, async FastAPI services, Pydantic schema validation, SQL & PostgreSQL"],
    },
    {
        category: "Generative AI & Agentic Systems",
        status: "Ongoing Practice",
        items: ["Prompt Engineering, Structured Outputs, RAG pipelines (LangChain / FAISS), LangGraph workflows"],
    },
    {
        category: "Cloud, DevOps & LLMOps",
        status: "Currently Learning",
        items: ["Docker containerization, GitHub Actions CI/CD, Terraform basics, LangSmith, Prometheus & Grafana"],
    },
];

// Technical Blog / Knowledge Sharing — All 7 topics cleanly structured with reading time, date & draft label.
export const articles = [
    {
        title: "Understanding Large Language Models",
        minutes: 6,
        date: "2026 · Field Note",
        category: "GENAI FUNDAMENTALS",
        draft: true,
        summary: "Tokenization, context windows, temperature, and why surrounding system design matters as much as the prompt.",
        body: [
            "Large Language Models predict the next token conditioned on a finite context window. Understanding tokenization, attention limits, and sampling controls is the foundation for building predictable AI software.",
            "In engineering workflows, raw text completion is rarely enough on its own. Reliable applications wrap the model with clear system boundaries, schema enforcement, retry logic, and deterministic post-processing.",
            "Note: This technical article slot is structured for Laxman's upcoming deep-dive write-up and code examples.",
        ],
    },
    {
        title: "How RAG Architecture Works",
        minutes: 7,
        date: "2026 · Field Note",
        category: "RAG SYSTEMS",
        draft: true,
        summary: "Breaking down document ingestion, chunking strategy, vector embeddings, similarity search, and grounded generation.",
        body: [
            "Retrieval-Augmented Generation bridges static model weights with private, up-to-date documents by retrieving relevant chunks before generating an answer.",
            "Retrieval quality depends heavily on clean text extraction, thoughtful chunk sizes, metadata filtering, and clear citation formatting so users can verify every claim against source pages.",
            "Note: This article slot is ready for Laxman's full RAG implementation notes and benchmarks once published.",
        ],
    },
    {
        title: "AI Agents vs Traditional Automation",
        minutes: 5,
        date: "2026 · Field Note",
        category: "AGENTIC WORKFLOWS",
        draft: true,
        summary: "When to use deterministic scripts or state machines versus flexible LLM tool-calling loops with human checkpoints.",
        body: [
            "Not every problem needs an autonomous agent. Deterministic scripts and rule engines are faster, cheaper, and easier to audit when inputs and branches are well-defined.",
            "AI agents shine when workflows involve unstructured documents, dynamic tool selection, or ambiguous routing—especially when paired with bounded state graphs (such as LangGraph) and human-in-the-loop approval.",
        ],
    },
    {
        title: "Deploying AI Applications on AWS",
        minutes: 7,
        date: "2026 · Field Note",
        category: "CLOUD / AWS",
        draft: true,
        summary: "Comparing serverless Lambda + API Gateway patterns with containerized EC2 deployments, IAM boundaries, and CloudWatch logging.",
        body: [
            "Moving an AI prototype off localhost requires thinking through secrets management, IAM least-privilege roles, API timeouts, and cost control.",
            "Serverless patterns (API Gateway + Lambda + S3 + DynamoDB) fit event-driven document extraction well, while Docker containers on EC2 provide flexibility for longer-running services.",
        ],
    },
    {
        title: "Introduction to LLMOps",
        minutes: 6,
        date: "2026 · Field Note",
        category: "LLMOPS",
        draft: true,
        summary: "Prompt versioning, structured output testing, latency budgets, and regression checks for LLM-powered software.",
        body: [
            "LLMOps extends DevOps practices to probabilistic model systems: versioning prompts alongside code, validating JSON outputs against strict schemas, and evaluating changes before release.",
            "Treating prompts, retrieval parameters, and model versions as tracked artifacts prevents silent regressions as applications evolve.",
        ],
    },
    {
        title: "Monitoring AI Applications",
        minutes: 6,
        date: "2026 · Field Note",
        category: "OBSERVABILITY",
        draft: true,
        summary: "Tracking token usage, response latency, API error rates, and trace spans with LangSmith, Prometheus, and Grafana.",
        body: [
            "Once an LLM service handles real requests, visibility into tail latency, failed tool calls, and token consumption per workflow becomes essential.",
            "Combining trace inspection tools like LangSmith with infrastructure metrics in Prometheus and Grafana connects model behavior to system health.",
        ],
    },
    {
        title: "Python for AI Automation",
        minutes: 5,
        date: "2026 · Field Note",
        category: "PYTHON ENGINEERING",
        draft: true,
        summary: "Using FastAPI, Pydantic, async I/O, and clean modular pipelines to turn manual document workflows into reliable Python services.",
        body: [
            "Python sits at the center of AI automation because of its ecosystem—from PDF parsing and data validation with Pydantic to async APIs with FastAPI and LLM SDK integrations.",
            "Clean separation between document ingestion, model invocation, validation, and database storage keeps automation pipelines maintainable and testable.",
        ],
    },
];

export const terminalCommands = {
    help: "commands: about | skills | experience | projects | architecture | education | blog | resume | contact",
    about: "Laxman Birajdar — Electronics & Telecom Eng. graduate transitioning into AI Engineering (GenAI, Python, AWS, LLMOps).",
    skills: "Working: Python, SQL, LLMs, Prompt Eng., FastAPI, Git | Familiar: LangChain, OpenAI, PostgreSQL, FAISS, AWS, Docker | Learning: LangGraph, Bedrock, Terraform, K8s, LangSmith",
    experience: "AffinityX / Affinity Express — Junior Associate, Data Processor (PO automation, Python processing, JSON validation).",
    projects: "01 PO Processing [Proposed] · 02 RAG Assistant [Planned] · 03 LangGraph Agent [Planned] · 04 AWS Serverless AI [Planned] · 05 LLM Monitoring [Planned]",
    architecture: "4 interactive blueprints ready: LLM Pipeline | RAG Flow | AWS Serverless | PO Extraction.",
    education: "B.E. Electronics & Telecom (RGIT Mumbai) · Diploma Electronics Eng. (Govt. Polytechnic Mumbai).",
    blog: "7 technical field notes on LLMs, RAG, Agents, AWS deployment, LLMOps, Monitoring & Python.",
    resume: "downloading Laxman_Birajdar_Resume.pdf...",
    contact: "laxmanbirajdar057@gmail.com — scrolling to contact channel...",
};
