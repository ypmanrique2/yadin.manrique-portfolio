import { RevealOnScroll } from "../RevealOnScroll";

const projects = [
    {
        title: "YadinStore · e-Shop SaaS · Enterprise e-Commerce",
        badge: "⭐ Distributed Systems Architecture · Multi-tenant · Hardened",
        badgeClass: "bg-green-500/20 text-green-300",
        dates: "OCT 2025 — ACTUALIDAD",
        description:
            "Diseñé e implementé YadinStore, un SaaS e-Commerce Engine con Angular 21 + Nx + Module Federation y arquitectura de micro-frontends, respaldado por un monolito modular en Java 25 + Spring Boot 3.5.16/Spring Modulith. Apliqué Clean/Hexagonal Architecture + DDD, integración Kafka KRaft + Transactional Outbox + DLT + Idempotency, y MongoDB para persistencia con principio ACID. La solución incorpora RBAC + Multi-Tenancy, pruebas de integración con Testcontainers y un flujo CI/CD con GitHub Actions, Jenkins y Docker sobre infraestructura cloud. Arquitectura limpia (Clean Architecture), diseño guiado por el dominio (Domain-Driven Design - DDD) y arquitectura hexagonal (Hexagonal Architecture), asegurada con control de acceso basado en roles (Role-Based Access Control - RBAC), aislamiento estricto por inquilino (Multi-Tenancy Isolation), Docker con Kubernetes (K8s) mediante k3d (Docker/Kubernetes local). Asistente IA con orquestación multi-LLM (Gemini Flash Lite, Groq, OpenRouter) mediante cadena con failover automático, RAG con embeddings y búsqueda vectorial nativa en MongoDB, y guardrails anti-alucinación (validación de entrada anti-PII con rate limit por tenant, validación de salida anclada al contexto recuperado y fallback honesto), integrado vía Model Context Protocol (MCP). Optimicé el asistente IA con caché L1 en Upstash Redis (TLS) y cadena Groq LPU → Gemini → OpenRouter: de 2.1–4.0 s a ~420–650 ms en miss y <45 ms en hit.",
        chips: ["Java 25", "Spring Boot 3.5.16", "Spring Modulith", "X-Tenant-ID", "Angular 21", "Nx", "Module Federation", "Kafka", "RabbitMQ 4.0 / AMQP", "Caffeine", "OpenTelemetry / OTLP", "MongoDB", "NgRX", "Kubernetes (K8s)", "Hexagonal Architecture", "DDD", "Transactional Outbox", "Angular Signals", "DLT", "Idempotency", "Resilience4j", "Virtual Threads", "Spring Security", "JWT", "RBAC", "Clean Architecture", "Multi-Tenancy", "OWASP", "IDOR", "EDA", "Docker", "k3d", "Kustomize", "SealedSecrets (kubeseal)", "GHCR", "Testcontainers", "Mockito", "JUnit 5", "Jupiter", "GitHub Actions", "OpenAPI (springdoc)", "MapStruct", "Spotless", "JaCoCo", "OpenPay", "DIAN e-Invoicing", "GraphQL solo-lectura (Spring for GraphQL)", "SEO AI First", "AI", "LLM", "Agentic AI", "AI Assistant", "LLM orchestration", "RAG", "Vector Search", "LLM Guardrails", "Gemini", "Groq", "OpenRouter", "MCP", "Redis", "Upstash Redis (TLS)", "Semantic Cache L1", "LLM Latency Optimization", "Groq LPU", "GxP / ALCOA+", "DevSecOps Gates (13 etapas)", "Secret Scanning (Gitleaks)", "Contract Tests · Provenance SLSA L1", "OWASP AISVS · LLM Top 10", "OWASP Agentic AI Top 10", "NIST SSDF · ISO/IEC 27001", "ALCOA+ CCEA · DIAN", "Ley 1581/2012 · SIC", "Angular ng test --watch=false + Capacitor/Gradle; alineación de specs sin inflar cobertura.", "AckMode.RECORD", ".DLT", "Gradle/Capacitor", "Node"],
        href: "https://yadinstore-frontend.onrender.com/",
        demo: { email: "usuario.demo@yadinstore.com", password: "1cLaVeDePrUeBa+" },
    },
    {
        title: "YadinStore · Admin Dashboard SaaS Multi-Vendor",
        badge: "🔐 SaaS Admin · Multi-Tenant Dashboard",
        badgeClass: "bg-green-500/10 text-green-500 border border-green-500/30",
        dates: "OCT 2025 — ACTUALIDAD",
        description:
            "Diseñé e implementé el Panel Administrativo SaaS de YadinStore, una consola de operación empresarial (Enterprise Administrative Dashboard) preparada como micro-frontend remoto (Remote Micro-Frontend) con Angular 21, Nx Monorepo y federación de módulos (Module Federation). Lideré la gestión reactiva de productos, usuarios, métricas y ventas con señales (Angular Signals), blindando la consola con arquitectura de seguridad endurecida (Hardened Security Architecture): autenticación JWT con acceso por ticket de un solo uso (One-Time Ticket Access), control de acceso basado en roles (Role-Based Access Control - RBAC), protección anti-IDOR (Anti-IDOR Protection) y aislamiento estricto por inquilino (X-Tenant-ID Multi-Tenancy Isolation), integrada con servicios Spring Boot 3.5.16 y base de datos MongoDB. Asistente IA con orquestación multi-LLM (Gemini Flash Lite, Groq, OpenRouter) mediante cadena con failover automático, RAG con embeddings y búsqueda vectorial nativa en MongoDB, y guardrails anti-alucinación (validación de entrada anti-PII con rate limit por tenant, validación de salida anclada al contexto recuperado y fallback honesto), integrado vía Model Context Protocol (MCP). Optimicé el asistente IA con caché L1 en Upstash Redis (TLS) y cadena Groq LPU → Gemini → OpenRouter: de 2.1–4.0 s a ~420–650 ms en miss y <45 ms en hit.",
        chips: ["Java 25", "Spring Boot 3.5.16", "Spring Modulith", "X-Tenant-ID", "Angular 21", "Nx", "Module Federation", "Kafka", "RabbitMQ 4.0 / AMQP", "Caffeine", "OpenTelemetry / OTLP", "MongoDB", "NgRX", "Kubernetes (K8s)", "Hexagonal Architecture", "DDD", "Transactional Outbox", "Angular Signals", "DLT", "Idempotency", "Resilience4j", "Virtual Threads", "Spring Security", "JWT", "RBAC", "Clean Architecture", "Multi-Tenancy", "OWASP", "IDOR", "EDA", "Docker", "k3d", "Kustomize", "SealedSecrets (kubeseal)", "GHCR", "Testcontainers", "Mockito", "JUnit 5", "Jupiter", "GitHub Actions", "OpenAPI (springdoc)", "MapStruct", "Spotless", "JaCoCo", "OpenPay", "DIAN e-Invoicing", "GraphQL solo-lectura (Spring for GraphQL)", "SEO AI First", "human-in-the-loop", "SEO organic", "AI", "LLM", "Agentic AI", "AI Assistant", "LLM orchestration", "RAG", "Vector Search", "LLM Guardrails", "Gemini", "Groq", "OpenRouter", "MCP", "Redis", "Upstash Redis (TLS)", "Semantic Cache L1", "LLM Latency Optimization", "Groq LPU", "GxP / ALCOA+", "DevSecOps Gates (13 etapas)", "Secret Scanning (Gitleaks)", "Contract Tests · Provenance SLSA L1", "OWASP AISVS · LLM Top 10", "OWASP Agentic AI Top 10", "NIST SSDF · ISO/IEC 27001", "ALCOA+ CCEA · DIAN", "Ley 1581/2012 · SIC", "Angular ng test --watch=false + Capacitor/Gradle; alineación de specs sin inflar cobertura.", "AckMode.RECORD", ".DLT", "Gradle/Capacitor", "Node"],
        href: "https://yadinstore-admin.onrender.com/",
        demo: { email: "usuario.demo@yadinstore.com", password: "1cLaVeDePrUeBa+" },
    },
    {
        title: "YadinStore · Backend API + Kafka + CI/CD & Observabilidad",
        badge: "🔧 Backend Event Driven · Kafka · CI/CD · Observabilidad",
        badgeClass: "bg-green-500/10 text-green-500 border border-green-500/30",
        dates: "OCT 2025 — ACTUALIDAD",
        description:
            "Diseñé y sostengo este backend con Java 25 y Spring Boot 3.5.16 sobre Spring Modulith, con Hexagonal + DDD y Virtual Threads para concurrencia real. Persisto en MongoDB con diseño ACID y consistencia eventual con Kafka KRaft vía Outbox transaccional, Resilience4j, Idempotencia y DLT. Integro RabbitMQ 4.0 / Spring AMQP para trabajos asíncronos e invalidación de caché, con activación fail-safe (Porcelain), publisher confirms y DLX; uso Caffeine local con TTL de 5 minutos y límite de 1.000 entradas. Aseguro con Spring Security, JWT, RBAC, X-Tenant-ID, Rate Limiting y anti-IDOR server-side. Mantengo fronteras explícitas por módulo y contrato, con Testcontainers para integración real antes de cada despliegue. Automatizo con GitHub Actions, Jenkins, Docker y K8s (Kustomize + SealedSecrets), y observo con Prometheus, Grafana, ELK, Micrometer Tracing y OpenTelemetry/OTLP. Documento lo justo: contratos, decisiones y cómo correrlo en local. Expongo GraphQL read-only (2 queries, schema-first) sobre catálogo, con tenant server-side y sin introspección en prod, más OpenAPI (springdoc) para el contrato REST. Declaro la API como código y cuido la calidad con MapStruct, Spotless y JaCoCo. Integro pasarelas de pago (OpenPay: PSE, Efecty, tarjeta, con webhook firmado) y facturación electrónica DIAN (UBL, firma XAdES, CUFE/CUDE). El asistente IA usa orquestación multi-LLM (Gemini Flash Lite, Groq, OpenRouter) con cadena de failover, RAG con búsqueda vectorial nativa en MongoDB y guardrails anti-alucinación (anti-PII + rate limit por tenant + fallback honesto), integrado vía MCP. Optimicé el asistente IA con caché L1 en Upstash Redis (TLS) y cadena Groq LPU → Gemini → OpenRouter: de 2.1–4.0 s a ~420–650 ms en miss y <45 ms en hit. Lo mantengo con criterio de costo: si el monitor se ve OFFLINE o Elasticsearch LOCAL ONLY en amarillo — es el free-tier, no un bug. Con este proyecto demuestro mi capacidad para operar sistemas distribuidos críticos en producción, conectando arquitectura hexagonal, mensajería resiliente, seguridad endurecida y observabilidad de nivel empresarial.",
        chips: ["Java 25", "Spring Boot 3.5.16", "Spring Modulith", "Kafka 3.9.2", "RabbitMQ 4.0 / AMQP", "Caffeine", "OpenTelemetry / OTLP", "MongoDB", "Hexagonal Architecture", "DDD", "Transactional Outbox", "DLT", "Idempotency", "Resilience4j", "Spring Security", "JWT", "RBAC", "X-Tenant-ID", "Multi-Tenancy", "OWASP", "IDOR", "Rate Limiting", "Mongock", "Testcontainers", "Mockito", "JUnit 5", "Jupiter", "Docker", "k3d", "Kustomize", "SealedSecrets (kubeseal)", "GHCR", "SASL_SSL", "GitHub Actions", "Jenkins 2.468.2", "Jenkinsfile", "Pipeline as Code", "DinD", "Grafana 10.4.3", "Prometheus", "Elasticsearch 8.15.3", "Kibana 8.15.3", "Micrometer", "JasperReports", "OpenAPI (springdoc)", "MapStruct", "Spotless", "JaCoCo", "OpenPay", "DIAN e-Invoicing", "Render", "GraphQL solo-lectura (Spring for GraphQL)", "Virtual Threads", "AI", "LLM", "Agentic AI", "AI Assistant", "LLM orchestration", "RAG", "Vector Search", "LLM Guardrails", "Gemini", "Groq", "OpenRouter", "MCP", "Redis", "Upstash Redis (TLS)", "Semantic Cache L1", "LLM Latency Optimization", "Groq LPU", "GxP / ALCOA+", "DevSecOps Gates (13 etapas)", "Secret Scanning (Gitleaks)", "Contract Tests · Provenance SLSA L1", "OWASP AISVS · LLM Top 10", "OWASP Agentic AI Top 10", "NIST SSDF · ISO/IEC 27001", "ALCOA+ CCEA · DIAN", "Ley 1581/2012 · SIC", "EDA", "AckMode.RECORD + DefaultErrorHandler + backoff exponencial con jitter + .DLT forzado; Kafka retry/DLQ verificado con test + mvn clean test 620/620", "AckMode.RECORD", ".DLT", "Gradle/Capacitor", "Node"],
        href: "https://yadinstore-jenkins-obs-live.onrender.com/jenkins-dashboard.html",
        linkLabel: "Ver monitor Kafka + Docker + K8s (k3d) + CI/CD & Observabilidad →",
    },
    {
        title: "Insurance CRM · Plataforma de Gestión y Digitalización de Seguros",
        badge: "🛡️ Business Process Digitalization",
        badgeClass: "bg-green-500/10 text-green-500 border border-green-500/30",
        dates: "MAR 2026 — MAR 2026",
        description:
            "Arquitecté y desarrollé Insurance CRM para transformar información operativa dispersa en múltiples hojas de Excel en una plataforma web centralizada de gestión para asesores de seguros. Analicé y estructuré los datos para concentrar en un dashboard administrativo tipo CRM la gestión de clientes, pólizas y siniestros, facilitando la consulta, organización y seguimiento del flujo operativo y reduciendo la dependencia de archivos aislados. Diseñé el front-end desacoplado con React, TypeScript, Vite y Tailwind CSS bajo una arquitectura basada en componentes, optimizando el rendimiento, la gestión de estado y la visualización de datos (Data Visualization). En la capa de servidor, construí una API RESTful en Python con Flask y Gunicorn, encargada de sanitizar entradas, aplicar validaciones estrictas y orquestar la persistencia sobre SQLite, asegurando un despliegue continuo mediante un pipeline de CI/CD con GitHub Actions hacia Render. Organicé el backend con application factory y Blueprints por dominio, con consultas enfocadas al dashboard de cartera (clientes, pólizas y siniestros), y complementé la tabla de cartera con filtros rápidos en Vanilla JS por estado y cliente. Con este proyecto demuestro mi capacidad para convertir procesos empresariales desestructurados en soluciones de software utilizables, conectando análisis de datos, modelado de procesos, desarrollo Full Stack y diseño de interfaces orientadas a la operación real.",
        chips: ["React", "TypeScript", "TailwindCSS", "HTML5", "CSS3", "Vite", "GitHub Actions", "Python", "Flask", "Gunicorn", "SQLite", "PostgreSQL", "Render", "API RESTful", "CI/CD", "Data Visualization", "Dashboard", "CRM", "Business Process Digitalization", "Excel", "Component-Based Architecture", "Clean Code", "Secure Coding", "Data Sanitization", "Input Validation", "State Management", "Performance Optimization"],
        href: "https://ypmanrique2.github.io/insurance-crm-frontend/",
    },
    {
        title: "Marketplace de comercio electrónico VE&CO (Web)",
        badge: "Fui colaborador fullstack al código núcleo (Core Contributor)",
        badgeClass: "bg-green-500/10 text-green-500 border border-green-500/30",
        dates: "JUN 2026 — AGO 2026",
        description:
            "Contribuí como desarrollador fullstack al código núcleo (Core Contributor) del marketplace VE&CO, plataforma colombiana donde empresas y emprendedores publican, venden y gestionan productos. Implementé interfaces reactivas en Angular con TypeScript estricto y gestión de estado con RxJS, maquetado escalable con SCSS responsive, y una API REST en Node.js con Express para catálogo, autenticación con Firebase (Auth) y JWT, y persistencia en MongoDB. La solución opera con despliegue continuo sobre Fly.io, pagos electrónicos seguros y cumplimiento de la normativa colombiana de comercio electrónico y protección de datos, con sanitización de entradas y control de acceso por roles (Role-Based Access Control - RBAC).",
        chips: ["Angular", "Node.js", "Express", "SCSS", "Firebase", "Fly.io", "TypeScript", "MongoDB", "RxJS", "REST API", "Firebase Auth", "JWT", "RBAC", "Responsive Design", "CI/CD", "SEO"],
        href: "https://veycoo.com.co/",
    },
    {
        title: "App de PlayStore: VE&CO, Marketplace de comercio electrónico",
        badge: "Fui colaborador fullstack al código núcleo (Core Contributor)",
        badgeClass: "bg-green-500/10 text-green-500 border border-green-500/30",
        dates: "JUN 2026 — AGO 2026",
        description:
            "Contribuí como desarrollador fullstack al código núcleo (Core Contributor) de la app omnicanal VE&CO, que conecta compradores y vendedores desde web, móvil y back-end en la nube. Construí la experiencia móvil distribuida en PlayStore con renderizado adaptativo, autenticación segura con Firebase (Auth) y JWT, gestión de productos, pagos electrónicos, logística y mensajería sobre una API REST en Node.js con Express y persistencia en MongoDB. Los servicios, desplegados en Fly.io bajo arquitectura escalable orientada a servicios, aplican control de acceso por roles (Role-Based Access Control - RBAC), validación de entradas y cumplimiento normativo colombiano.",
        chips: ["Angular", "Node.js", "Express", "SCSS", "Firebase", "Fly.io", "Java", "TypeScript", "MongoDB", "PlayStore", "RxJS", "REST API", "Firebase Auth", "JWT", "RBAC", "Responsive Design", "CI/CD"],
        href: "https://play.google.com/store/apps/details?id=app.veycoo.co&hl=es_CO",
    },
    {
        title: "eShop corporativa de alta disponibilidad",
        badge: "⭐ Flagship · eShop OEM SaaS",
        badgeClass: "bg-green-500/20 text-green-300",
        dates: "OCT 2025 — FEB 2026",
        description:
            "Diseñé e implementé una solución de e-commerce corporativa endurecida (Hardened e-Commerce Solution) para transacciones masivas bajo modelo de roles estricto (Strict RBAC Model). El front-end opera con renderizado de servidor (Server-Side Rendering - SSR) en Next.js con React y TypeScript, autenticación federada con Keycloak (Identity and Access Management - IAM) y NextAuth; el back-end expone servicios en Java con Spring Boot y Spring Security con persistencia en MongoDB. La arquitectura separa responsabilidades por capas (Clean Architecture), aplica mínimo privilegio, validación de entradas OWASP y operación privada, escalable y de alta fiabilidad aun en temporada alta.",
        chips: ["React", "Next.js", "Java", "TypeScript", "MongoDB", "Spring Boot", "Spring Security", "Keycloak", "NextAuth", "SSR", "RBAC", "OWASP", "Clean Architecture", "REST API"],
        href: "https://eshop-oem.netlify.app",
    },
    {
        title: "Portafolio adaptable a empresas",
        badge: "Actual",
        badgeClass: "bg-green-500/10 text-green-500 border border-green-500/30",
        dates: "FEB 2024 — ABR 2024",
        description:
            "Diseñé e implementé un portafolio adaptable (Adaptive Portfolio) de mediana complejidad para empresas productoras que exhiben su catálogo e incrementan ventas en línea. Construí el front-end en Angular con TypeScript y estado reactivo con RxJS, una API REST en Node.js con Express para contenido dinámico, maquetado escalable con SCSS responsive y despliegue en la nube con Firebase (Hosting). La solución aplica diseño responsive mobile-first, SEO on-page y código limpio por componentes.",
        chips: ["Angular", "Node.js", "Express", "SCSS", "Firebase", "TypeScript", "RxJS", "REST API", "Responsive Design", "SEO"],
        href: "https://ypmanrique2.github.io/portfolio-angular/",
    },
    {
        title: "Landing Page para servicios profesionales",
        badge: "Actual · Brevo",
        badgeClass: "bg-green-500/10 text-green-500 border border-green-500/30",
        description:
            "Diseñé e implementé una landing profesional (Professional Landing Page) en WordPress con tema ligero y campos personalizados con ACF Pro (Advanced Custom Fields). Optimicé el SEO on-page, el rendimiento con caché y compresión, y el maquetado responsive con CSS3 sobre base de datos MySQL optimizada. La mensajería directa al correo opera con Brevo, y el back-end en PHP expone tabla personalizada de contactos con validación y sanitización de datos, peticiones AJAX con nonce de seguridad (Security Nonces) y notificaciones por email HTML.",
        chips: ["WordPress", "ACF Pro", "PHP", "MySQL", "CSS3", "Vanilla JS", "SEO", "Brevo", "jQuery", "AJAX", "HTML5", "Responsive Design", "Security Nonces", "Hooks", "Custom Post Types"],
        href: "https://diana-morantes.infinityfree.io/wp/",
    },
    {
        title: "Landing page AI first & SEO human in the loop + Security hardening (WordPress - A.C.F. pro)",
        badge: "Actual · AI First",
        badgeClass: "bg-green-500/10 text-green-500 border border-green-500/30",
        description:
            "Diseñé e implementé una landing con enfoque AI-first y SEO con humano en el bucle (Human-in-the-Loop) sobre WordPress con tema ligero y lógica de negocio separada en hooks (Separation of Concerns). Modelé la base MySQL con optimización de consultas, esquema versionado con dbDelta y operaciones CRUD robustas en manejo de estados. El front-end combina VanillaJS moderno y maquetado CSS3 responsive bajo principios de arquitectura limpia (Clean Architecture) con ACF Pro, endurecimiento de seguridad (Security Hardening) y cabeceras seguras.",
        chips: ["WordPress", "Vanilla JS", "SEO human in the loop", "AI first", "MySQL", "HTML5", "CSS3", "JavaScript", "ACF Pro", "PHP", "Hooks", "dbDelta", "Responsive Design", "Security Hardening", "Clean Architecture", "Custom Post Types"],
        href: "https://b2b-sucessintheair.infinityfree.me/",
    },
    {
        title: "App consumidora de API educativa (Full-Stack MySQL + RBAC)",
        badge: "Demo interactiva disponible",
        badgeClass: "bg-amber-500/10 text-amber-400 border border-amber-500/30",
        dates: "ENE 2026 — ENE 2026",
        description:
            "Diseñé e implementé una web-app full-stack (Full-Stack Web App) en Angular que consume una API REST educativa en Node.js con Express. Aseguré la autenticación por sesión con cookie HTTP-only (HTTP-Only Session Cookie), login protegido con guards e interceptores, persistencia en MySQL con gestión de usuarios y roles (Role-Based Access Control - RBAC), estado reactivo con RxJS y comunicación segura cross-origin mediante CORS con lista de orígenes permitidos (Allowlist). La calidad se respalda con pruebas unitarias en Jasmine y Karma.",
        chips: ["Angular", "Node.js", "Express", "RxJS", "TypeScript", "SQL", "Jasmine", "Karma", "MySQL", "CORS", "Route Guards", "RBAC", "REST API", "Responsive Design"],
        href: "https://pokedexaplication.netlify.app/",
    },
    {
        title: "Intranet adaptable a corporaciones",
        badge: "Actual · Hardened",
        badgeClass: "bg-green-500/10 text-green-500 border border-green-500/30",
        description:
            "Diseñé y desarrollé la arquitectura full-stack de la intranet institucional (Institutional Intranet) bajo modelo SaaS sobre Google Cloud Platform, adaptable a corporaciones que gestionan, editan y comparten archivos confidenciales. Implementé control de acceso por roles (Role-Based Access Control - RBAC) con niveles de seguridad ajustables de edición y lectura, gestión de archivos con clasificación de confidencialidad y adopción de metodologías ágiles con KPIs. Solución endurecida (Hardened) bajo principios OWASP, evaluada con estándares ISO 9001 y NTC 6744.",
        chips: ["HTML5", "CSS3", "TypeScript", "Firebase", "GCP", "RBAC", "IAM", "OWASP", "Responsive Design", "Google Workspace"],
        href: "https://sites.google.com/comfaoriente.com/intranetcolcampestre",
    },
    {
        title: "Página personalizable a negocios",
        badge: "Actual",
        badgeClass: "bg-green-500/10 text-green-500 border border-green-500/30",
        dates: "SEP 2023 — OCT 2023",
        description:
            "Diseñé e implementé una página ligera (Lightweight Business Page) de complejidad básica para personas y negocios pequeños que exhiben sus productos o servicios en internet. Maquetado semántico en HTML5 con estilos CSS3 responsive mobile-first y comportamiento en JavaScript vainilla (Vanilla JS), con SEO on-page básico, accesibilidad con etiquetas aria y despliegue estático en GitHub Pages para carga rápida y costo cero.",
        chips: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "SEO", "GitHub Pages", "Semantic HTML", "Accessibility"],
        href: "https://ypmanrique2.github.io/Avanzando/",
    },
];

export const Proyectos = () => {
    return (
        <section
            id="proyectos"
            className="min-h-screen flex items-center justify-center py-20"
        >
            <RevealOnScroll>
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-green-500 to-cyan-400 bg-clip-text text-transparent text-center">
                        Proyectos Destacados
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {projects.map((project, key) => (
                            <div
                                key={key}
                                className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,24,0.2)] transition"
                            >
                                {project.badge && (
                                    <span
                                        className={`inline-block text-xs px-2 py-0.5 rounded-full mb-2 ${project.badgeClass}`}
                                    >
                                        {project.badge}
                                    </span>
                                )}
                                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                {project.dates && (
                                    <p className="text-xs text-gray-500 font-mono mb-2">
                                        {project.dates}
                                    </p>
                                )}
                                <p className="text-gray-400 mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.chips.map((tech, index) => (
                                        <span
                                            key={index}
                                            className="bg-green-500/10 text-green-500 py-1 px-3 rounded-full text-sm hover:bg-green-500/20 hover:shadow-[0_2px_8px_rgba(59,130,24,0.1)] transition-all"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                                {project.demo && (
                                    <div className="flex flex-wrap items-center gap-2 mb-4 p-2 rounded-lg border border-dashed border-white/20 bg-white/5">
                                        <span className="text-xs text-gray-400 font-semibold tracking-wide w-full">
                                            Demo · solo lectura:
                                        </span>
                                        <code className="text-xs text-green-400 bg-green-500/10 px-2 py-0.5 rounded-md font-mono">
                                            {project.demo.email}
                                        </code>
                                        <code className="text-xs text-green-400 bg-green-500/10 px-2 py-0.5 rounded-md font-mono">
                                            {project.demo.password}
                                        </code>
                                    </div>
                                )}
                                <div className="flex justify-between items-center">
                                    <a
                                        href={project.href}
                                        target="_blank"
                                        rel="noopener"
                                        aria-label={`Ver proyecto: ${project.title}`}
                                        className="relative z-10 inline-block py-2 pr-4 pl-1 -ml-1 text-blue-400 hover:text-blue-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
                                    >
                                        {project.linkLabel || "Ver Proyecto →"}
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};
