import { RevealOnScroll } from "../RevealOnScroll";

const Dots = ({ level }) => (
    <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
            <span
                key={i}
                className={`h-2.5 w-2.5 rounded-full border border-green-500 ${i <= level ? "bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.6)]" : ""}`}
            />
        ))}
    </div>
);

const coreStack = [
    { name: "Angular (v10–v21)", level: 5 },
    { name: "React 19", level: 4 },
    { name: "Next.js / SSR", level: 4 },
    { name: "TypeScript", level: 5 },
    { name: "Node.js / Express", level: 4 },
    { name: "Java 25 / Spring Boot 3.5.16", level: 4 },
    { name: "Python / Flask", level: 3 },
    { name: "TailwindCSS / SCSS", level: 4 },
    { name: "WordPress / ACF Pro / PHP", level: 4 },
    { name: "RxJS / Signals / Redux", level: 4 },
    { name: "Vite / esbuild", level: 3 },
];

const dataCloud = [
    { name: "MySQL / PostgreSQL", level: 4 },
    { name: "MongoDB", level: 4 },
    { name: "Firebase / GCP", level: 4 },
    { name: "Docker / Kubernetes (k3d local, AKS cert)", level: 4 },
    { name: "Kafka / Event-Driven", level: 4 },
    { name: "RabbitMQ / AMQP", level: 3 },
    { name: "Caffeine / Spring Cache", level: 3 },
    { name: "Redis / Upstash (TLS)", level: 4 },
    { name: "OpenTelemetry / OTLP", level: 3 },
    { name: "Keycloak / NextAuth (IAM)", level: 3 },
    { name: "SQLite / Express / REST", level: 4 },
    { name: "Render / Aiven / Fly.io", level: 3 },
    { name: "Azure", level: 3 },
    { name: "GitHub Actions / CI-CD", level: 4 },
    { name: "EmailJS / Brevo (forms)", level: 3 },
    { name: "Jenkins / Prometheus / Micrometer", level: 4 },
    { name: "Kibana / Grafana / Elasticsearch (free)", level: 4 },
];

const tagGroups = [
    {
        title: "Especialidades & Metodologías",
        tags: ["EDA", "Scrum", "Clean Architecture", "Hexagonal Architecture", "DDD", "SOLID", "MicroFront-Ends (MFE)", "REST API", "CI/CD", "OWASP Top 10", "ASVS", "SDD", "ITIL v4", "GraphQL solo-lectura (Spring for GraphQL)", "Idempotency", "Transactional Outbox", "DLT", "Resilience4j", "Testcontainers", "Spring Modulith", "OpenAPI (springdoc)", "MapStruct", "Spotless", "JaCoCo", "SEO AI First", "human-in-the-loop", "SEO organic"],
    },
    {
        title: "Cloud · Infra · Seguridad",
            tags: ["Kafka KRaft", "RabbitMQ / AMQP", "Caffeine", "OpenTelemetry / OTLP", "SSE", "Docker / Kubernetes (k3d)", "Kustomize", "SealedSecrets (kubeseal)", "GHCR", "GitHub Actions", "Jenkins", "Render", "Fly.io", "GCP", "Azure", "Aiven", "OCI", "Keycloak", "NextAuth", "JWT", "RBAC", "IAM", "Multi-Tenancy", "IDOR", "Rate Limiting", "Prometheus", "Grafana", "Elasticsearch", "Kibana", "Micrometer", "JasperReports", "Spring Modulith", "Spring Security", "Transactional Outbox", "DLT", "Resilience4j", "Testcontainers", "Virtual Threads", "X-Tenant-ID", "OpenPay", "DIAN e-Invoicing", "Mockito", "JUnit 5", "Jupiter", "Secrets Scanning", "Secret Management", "OWASP LLM Top 10", "LLM Safety", "Prompt Injection Detection", "Output Validation", "Sensitive Data Redaction", "SAST / SCA", "Redis", "Upstash Redis (TLS)", "Semantic Cache L1", "LLM Latency Optimization", "GxP / ALCOA+", "DevSecOps Gates (13 etapas)", "Secret Scanning (Gitleaks)", "Contract Tests · Provenance SLSA L1", "OWASP AISVS · LLM Top 10", "OWASP Agentic AI Top 10", "NIST SSDF · ISO/IEC 27001", "ALCOA+ CCEA · DIAN", "Ley 1581/2012 · SIC", "Prompt Injection Detection · Output Validation", "LLM Telemetry · Anomaly Detection"],
    },
    {
        title: "Frontend · IA · Ecosistema",
        tags: ["TailwindCSS", "WordPress/ACF Pro", "RxJS", "NgRX", "Vite", "esbuild", "Redux", "SSR", "MCP", "LLM", "AI", "Agentic AI", "AI Assistant", "LLM orchestration", "RAG", "Vector Search", "LLM Guardrails", "Gemini", "Groq", "OpenRouter", "Groq LPU", "EmailJS", "SEO", "CORS", "Firebase Auth", "Route Guards", "Responsive Design", "Semantic HTML", "Accessibility", "Security Hardening", "GitHub Pages", "Data Visualization", "Dashboard", "CRM", "Business Process Digitalization", "Excel", "Clean Code", "Secure Coding", "Input Validation", "State Management", "Performance Optimization", "JavaScript", "HTML5", "CSS3", "AJAX", "jQuery", "Hooks", "Security Nonces", "Jasmine / Karma"],
    },
];

const SkillRow = ({ name, level }) => (
    <div className="flex justify-between items-center mb-3">
        <span className="text-sm text-gray-300">{name}</span>
        <Dots level={level} />
    </div>
);

const TagCard = ({ title, tags }) => (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <h4 className="font-mono text-xs uppercase tracking-widest text-green-500 mb-4">
            {title}
        </h4>
        <div className="flex flex-wrap gap-2">
            {tags.map((tag, key) => (
                <span
                    key={key}
                    className="font-mono text-xs text-green-200 border border-green-500/25 bg-green-500/10 px-3 py-1 rounded-lg"
                >
                    {tag}
                </span>
            ))}
        </div>
    </div>
);

export const Habilidades = () => {
    return (
        <section
            id="habilidades"
            className="min-h-screen flex items-center justify-center py-20"
        >
            <RevealOnScroll>
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-green-500 to-cyan-400 bg-clip-text text-transparent text-center">
                        Habilidades
                    </h2>
                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                            <h4 className="font-mono text-xs uppercase tracking-widest text-green-500 mb-4">
                                Core Stack
                            </h4>
                            {coreStack.map((skill) => (
                                <SkillRow key={skill.name} name={skill.name} level={skill.level} />
                            ))}
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                            <h4 className="font-mono text-xs uppercase tracking-widest text-green-500 mb-4">
                                Datos · Cloud · Infra
                            </h4>
                            {dataCloud.map((skill) => (
                                <SkillRow key={skill.name} name={skill.name} level={skill.level} />
                            ))}
                        </div>
                    </div>
                    <div className="grid gap-6 md:grid-cols-3 mt-6">
                        {tagGroups.map((group) => (
                            <TagCard key={group.title} title={group.title} tags={group.tags} />
                        ))}
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};
