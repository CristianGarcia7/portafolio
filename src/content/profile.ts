/**
 * Single source of truth for all portfolio copy and structured data.
 * Components stay presentational and read from here — edit this file to
 * update the site's content, not the components.
 */

export type ContactLink = {
  label: string;
  href: string;
  icon: "mail" | "whatsapp" | "github" | "instagram" | "linkedin";
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
};

export type EducationItem = {
  title: string;
  institution: string;
  period: string;
};

export type CertificationItem = {
  title: string;
  issuer?: string;
  year: string;
};

export type AwardItem = {
  title: string;
  issuer: string;
  year: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Stat = {
  label: string;
  value: string;
};

export type ProjectItem = {
  name: string;
  description: string;
  tags: string[];
  status: "public" | "private" | "live";
  href?: string;
  featured?: boolean;
  /**
   * Overrides the default status badge text for "live" and "private"
   * projects (e.g. "Plataforma interna", or "Privado · En stage" for a
   * private project that is not in production yet).
   */
  badgeLabel?: string;
};

export const profile = {
  name: "Cristian Yohani García Rincón",
  shortName: "Cristian García",
  title: "Backend Developer",
  location: "Bogotá D.C., Colombia",
  experienceLabel: "1 año y 8 meses de experiencia",
  summary:
    "Backend Developer con 1 año y 8 meses construyendo y operando sistemas en producción en Omnicom Production (red BBDO). Diseño APIs REST con NestJS y TypeScript, llevo IA a producción (RAG y agentes LLM) y me encargo del despliegue y la operación en AWS. Construí Focus Tracker (API usada por ~300 colaboradores), un SSO central OpenID Connect para 3 aplicaciones internas, el backend de Perfect Store y un chatbot RAG con 160+ pruebas; además parcheé la seguridad de 22 servidores y ~200 sitios sin caídas. Antes aporté a una aplicación institucional activa en tres centros del SENA. Comprometido con el código limpio, las arquitecturas escalables y las buenas prácticas de DevOps.",
  photoUrl:
    "https://cpro7.wordpress.com/wp-content/uploads/2025/01/img_20240520_121732.jpg",
  photoAlt: "Foto de perfil de Cristian García",
  initials: "CG",
} as const;

/**
 * The owner may correct this address later — it lives in exactly one place.
 */
export const contactEmail = "criatiangarcia637@gmail.com";

export const contactLinks: ContactLink[] = [
  { label: "Email", href: `mailto:${contactEmail}`, icon: "mail" },
  {
    label: "WhatsApp",
    href: "https://wa.me/573124314119",
    icon: "whatsapp",
  },
  {
    label: "GitHub",
    href: "https://github.com/CristianGarcia7",
    icon: "github",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/nosoycris_7/",
    icon: "instagram",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/cristian-garcia-developer/",
    icon: "linkedin",
  },
];

export const heroStats: Stat[] = [
  { label: "usuarios en producción", value: "~300" },
  { label: "pruebas en el chatbot RAG", value: "160+" },
  { label: "apps con login único (SSO)", value: "3" },
  { label: "servidores parcheados sin caídas", value: "22" },
];

export const experience: ExperienceItem[] = [
  {
    role: "Backend Developer",
    company: "OMC Production",
    period: "Junio 2026 — Actualidad",
    bullets: [
      "Focus Tracker: API REST con NestJS + PostgreSQL usada por ~300 colaboradores, con Redis, colas BullMQ, S3, SES y 500+ pruebas automatizadas.",
      "Central SSO: diseñé y lideré un login único OpenID Connect multi-tenant (NestJS, oidc-provider) para 3 aplicaciones internas, con PKCE y roles por app.",
      "Perfect Store: backend NestJS + Prisma de una plataforma de imágenes de producto con IA, con RBAC de 4 roles y 58 permisos.",
      "Operación de la infraestructura AWS: parcheo de seguridad de 22 servidores y ~200 sitios sin caídas, migraciones y control de accesos IAM.",
      "CI/CD con Bitbucket Pipelines, OIDC y AWS SSM; mantenimiento del backend multi-país de Darnel (Laravel/WinterCMS).",
    ],
  },
  {
    role: "Práctica profesional, Desarrollador Backend",
    company: "OMC Production",
    period: "Diciembre 2025 — Junio 2026",
    bullets: [
      "Backend del sitio corporativo de Darnel (Laravel/WinterCMS): gestión de contenido, formularios, soporte multilenguaje.",
      "Plugin de WordPress con sistema RAG completo: indexa el contenido del sitio y responde preguntas con IA (OpenAI, Gemini o Claude).",
      "Búsqueda híbrida (vectorial + fulltext) con reranking y streaming en tiempo real vía Server-Sent Events.",
      "Enfoque de producción: cifrado AES-256-GCM de claves API, rate limiting, cola de indexación asíncrona y 160+ pruebas con PHPUnit en CI.",
      "Git flow en equipo (ramas, PRs, code review); refactor de módulos reduciendo deuda técnica.",
    ],
  },
  {
    role: "Desarrollador Backend",
    company: "SENA, Proyecto SgdCimm",
    period: "Abril 2025 — Diciembre 2025",
    bullets: [
      "App PHP + MySQL en producción usada en tres centros del SENA: CIMM Sogamoso, Centro para la Industria Petroquímica y Centro Internacional Náutico, Fluvial y Portuario (Cartagena).",
      "Configuración y mantenimiento del despliegue en servidor Linux.",
      "Funcionalidades backend para automatizar procesos administrativos.",
    ],
  },
];

export const education: EducationItem[] = [
  {
    title: "Ingeniería de Software",
    institution: "Politécnico Grancolombiano",
    period: "Jul 2025 — Actualidad (6.º semestre)",
  },
  {
    title: "Tecnólogo en Análisis y Desarrollo de Software",
    institution: "SENA",
    period: "2024 — 2026",
  },
  {
    title: "Técnico en Instalación de Sistemas Eléctricos Residenciales y Comerciales",
    institution: "SENA",
    period: "2022 — 2023",
  },
  {
    title: "Bachiller Técnico en Electricidad",
    institution: "I.E. Héctor Julio Rangel Quintero",
    period: "2018 — 2023",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Nest: Desarrollo backend escalable con Node",
    issuer: "Udemy · Fernando Herrera",
    year: "2026",
  },
  { title: "Programación con JavaScript", issuer: "Meta", year: "2025" },
  { title: "JavaScript Interactivo", year: "2024" },
  { title: "SQL Interactivo", year: "2024" },
];

export const awards: AwardItem[] = [
  {
    title: "Segundo puesto nacional en desarrollo de software — SENASOFT 2025",
    issuer: "SENA",
    year: "2025",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Backend",
    items: ["PHP", "Laravel", "NestJS", "Node.js", "Python", "TypeScript", "OpenID Connect / OAuth 2.0", "BullMQ"],
  },
  {
    category: "IA",
    items: [
      "Agentes de IA",
      "RAG",
      "OpenAI",
      "Gemini",
      "Claude",
      "LangChain",
      "Búsqueda vectorial",
    ],
  },
  {
    category: "Bases de datos",
    items: ["MySQL", "PostgreSQL", "Redis", "MongoDB"],
  },
  {
    category: "DevOps",
    items: ["Docker", "Linux", "AWS", "CI/CD", "Git/GitHub", "Nginx"],
  },
  {
    category: "Frontend",
    items: ["React", "Angular", "Vue", "Tailwind CSS"],
  },
];

export const languages = [
  { label: "Español", level: "Nativo" },
  { label: "Inglés", level: "Básico, en fortalecimiento" },
];

export const projects: ProjectItem[] = [
  {
    name: "Darnel — sitio corporativo",
    description:
      "Sitio corporativo de Darnel, empresa de empaques sostenibles. Trabajo en el sitio actual y en la migración del CMS desde cero a WinterCMS (Laravel), próxima a salir a producción: módulos de gestión de contenido, procesamiento de formularios y soporte multilenguaje para audiencias internacionales. Mantenimiento continuo con Laravel (WinterCMS) en PHP.",
    tags: ["PHP", "Laravel", "WinterCMS", "Multilenguaje"],
    status: "live",
    href: "https://www.darnelgroup.com",
    featured: true,
  },
  {
    name: "Tracker Focus",
    description:
      "Plataforma interna para registrar y hacer seguimiento a los proyectos de la iniciativa Focus, usada por ~300 colaboradores. Responsable del backend, la API y los despliegues: NestJS 11 + PostgreSQL, JWT con refresh tokens y visibilidad por roles y áreas, archivos en S3 con URLs prefirmadas, correos con SES vía cola BullMQ, Redis para rate limiting y caché, PM2 en clúster, 500+ pruebas automatizadas y un servidor MCP para consultarla desde Claude.",
    tags: ["NestJS", "PostgreSQL", "Redis", "BullMQ", "AWS", "Bitbucket Pipelines", "MCP"],
    status: "live",
    href: "https://focus-ocx.online",
    featured: true,
    badgeLabel: "Plataforma interna",
  },
  {
    name: "Asistente RAG para WordPress",
    description:
      "Plugin de WordPress con un sistema RAG completo: indexa el contenido del sitio y responde preguntas con IA (OpenAI, Gemini o Claude). Búsqueda híbrida vectorial + fulltext con reranking, streaming en tiempo real vía Server-Sent Events, cifrado AES-256-GCM de claves API, tokens de sesión firmados, rate limiting, cola de indexación asíncrona y 160+ pruebas con CI en Bitbucket Pipelines (PHPUnit, PHPStan y evaluación automática de calidad del RAG).",
    tags: ["PHP", "WordPress", "RAG", "SSE", "OpenAI", "Gemini", "Claude", "PHPUnit"],
    status: "private",
    featured: true,
  },
  {
    name: "Central SSO (OpenID Connect)",
    description:
      "Servicio central de inicio de sesión que diseñé y lideré de punta a punta: una sola cuenta para 3 aplicaciones internas y 2 clientes. Authorization Code con PKCE, Client Credentials para la API de administración, back-channel logout y cierre de sesión por app; roles por aplicación, invitaciones, bloqueo por intentos fallidos y contraseñas con argon2id. Panel de administración en Next.js y 61 archivos de pruebas (Jest).",
    tags: ["NestJS", "OpenID Connect", "OAuth 2.0", "PostgreSQL", "Redis", "AWS SES", "Next.js"],
    status: "private",
    featured: true,
    badgeLabel: "Privado · En stage",
  },
  {
    name: "Perfect Store",
    description:
      "Backend de una plataforma para agencias y marcas que genera imágenes de producto con IA: jerarquía Agencia → Cliente → Marca → SKU, cuotas por cliente y RBAC administrable con 4 roles y 58 permisos. Integración con AWS Bedrock y Google Gemini; despliegue de staging con Bitbucket Pipelines + OIDC + AWS SSM, sin llaves de larga duración.",
    tags: ["NestJS", "Prisma", "PostgreSQL", "AWS Bedrock", "Gemini", "RBAC"],
    status: "private",
    featured: true,
    badgeLabel: "Privado · En stage",
  },
  {
    name: "Operación de infraestructura AWS",
    description:
      "Opero la infraestructura AWS que aloja los sitios y aplicaciones de clientes de la agencia. Parcheé la seguridad de PHP en 22 servidores y ~200 sitios con verificación antes y después y snapshots EBS, sin un solo sitio caído; lideré la respuesta a incidentes y el endurecimiento (rotación de credenciales IAM, acceso cerrado por defecto) y migré aplicaciones a la cuenta AWS corporativa con SSO y roles de mínimo privilegio.",
    tags: ["AWS", "EC2", "SSM", "IAM", "Linux", "Nginx", "Bash"],
    status: "private",
    featured: true,
  },
  {
    name: "SgdCimm — SENA",
    description:
      "Aplicación PHP + MySQL en producción para automatizar procesos administrativos, activa en tres centros del SENA a nivel nacional. Incluye configuración y mantenimiento del despliegue en servidor Linux.",
    tags: ["PHP", "MySQL", "Linux"],
    status: "private",
    featured: true,
  },
  {
    name: "CompatiPC",
    description:
      "API que dice si un componente (RAM, disco, procesador, GPU, fuente, batería o cargador) es compatible con un equipo antes de comprarlo. Reglas técnicas deterministas antes de la IA y análisis con Google Gemini validado con Zod; si la IA falla, responde con las reglas y nunca inventa un veredicto. Sesiones en cookie httpOnly, rate limiting y exportación a PDF.",
    tags: ["NestJS", "TypeScript", "PostgreSQL", "Gemini", "Zod", "PDF"],
    status: "public",
    href: "https://github.com/CristianGarcia7/backend-compaticpc",
  },
  {
    name: "vcsiigo",
    description:
      "Backend en NestJS con autenticación JWT, colas en segundo plano con BullMQ, caché con Redis, subida de archivos a AWS S3, documentación con Swagger y parsing de CSV/XML.",
    tags: ["NestJS", "TypeORM", "PostgreSQL", "Redis", "BullMQ", "AWS S3", "JWT", "Swagger"],
    status: "public",
    href: "https://github.com/CristianGarcia7/vcsiigo",
  },
  {
    name: "EpsLaravel",
    description:
      "API REST en Laravel para la gestión de citas médicas, con autenticación JWT multi-guard y control de acceso por roles (doctor, paciente): agenda de horarios, aprobación de citas y perfiles.",
    tags: ["PHP", "Laravel", "JWT", "API REST", "MySQL"],
    status: "public",
    href: "https://github.com/CristianGarcia7/EpsLaravel",
  },
  {
    name: "langchain-mini",
    description:
      "Backend en Django que integra LangChain con Gemini (langchain-google-genai) para generar respuestas de IA, junto a módulos de usuarios y contenido.",
    tags: ["Python", "Django", "LangChain", "Gemini"],
    status: "public",
    href: "https://github.com/CristianGarcia7/langchain-mini",
  },
  {
    name: "aws-security-skill",
    description:
      "Skill para agentes de codificación con IA que enseña buenas prácticas de seguridad en AWS por defecto: roles IAM en lugar de credenciales de larga duración, manejo seguro de .env, puertos, S3, SES y Bedrock.",
    tags: ["AWS", "Seguridad", "IAM", "Bash", "Agentes de IA"],
    status: "public",
    href: "https://github.com/CristianGarcia7/aws-security-skill",
  },
  {
    name: "wp-backup-cli",
    description:
      "Herramienta de línea de comandos para automatizar backups de sitios WordPress hacia AWS S3, con soporte para múltiples sitios en un mismo servidor, monitoreo, recuperación ante desastres y restauración completa.",
    tags: ["Bash", "AWS S3", "WordPress", "CLI", "DevOps"],
    status: "public",
    href: "https://github.com/CristianGarcia7/wp-backup-cli",
  },
];

/**
 * Lines shown in the Hero "terminal" card, simulating a real request to the
 * RAG agent described in `experience` and `projects` below. Every technical
 * detail here (hybrid search, reranking, SSE streaming, the providers, the
 * 160+ tests) is already stated elsewhere in this file — nothing new is
 * claimed here, this is just a presentational reframing of those facts.
 */
export const terminalLog: string[] = [
  "$ curl -N https://api/agentes/consulta -d '{\"pregunta\":\"...\"}'",
  "> conectando con el pipeline RAG...",
  "> busqueda hibrida: vectorial + fulltext",
  "> reranking de resultados antes de responder",
  "> streaming de la respuesta via Server-Sent Events",
  "> proveedor de IA: OpenAI | Gemini | Claude",
  "> 160+ pruebas con PHPUnit en CI ✓",
];

export const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Educación", href: "#educacion" },
  { label: "Contacto", href: "#contacto" },
];
