// All text on the site lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Vishnu Prakash Dwivedi",
  role: "Full-Stack Engineer",
  location: "Bengaluru, India",
  email: "vishnukushinagar@gmail.com",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/imvishnudwivedi" },
    { label: "GitHub", href: "https://github.com/imvishnudwivedi" },
    { label: "Twitter", href: "https://twitter.com/imvishnudwivedi" },
  ],
  intro:
    "I build digital banking journeys and AI agents. At Tata Consultancy Services I work on payments and trade finance for a major Australian bank, using C# / .NET, NestJS, React, Next.js, AWS and Azure.",
};

export const facts = [
  { value: "9 years", label: "building for the web" },
  { value: "4 years", label: "on payments and trade finance systems" },
  { value: "3", label: "banking platforms: payments, transfers and trade finance" },
  { value: "7", label: "payment types in the domestic payments app" },
];

export type Work = { title: string; area: string; text: string; problem?: string; approach?: string; part?: string; result?: string; stack: string[] };

export const work: Work[] = [
  {
    title: "Trade finance for business customers",
    area: "Current project",
    text: "Digital trade loan journeys for business and institutional banking customers, with a Next.js frontend and NestJS APIs.",
    problem: "A trade loan passes through many steps and eligibility rules. If the frontend and the backend each keep their own copy of those rules, they drift apart.",
    approach: "A NestJS layer owns the workflow state and the business rules, backed by event-sourced PostgreSQL and Temporal. Feature flags and entitlement checks control which actions a customer can take.",
    part: "I work on the Next.js journeys and the NestJS layer, using typed API clients generated from OpenAPI specs.",
    stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Temporal", "OpenAPI", "LaunchDarkly"],
  },
  {
    title: "Digital banking and payments",
    area: "Payments",
    text: "Domestic payment journeys covering bank transfers, PayID and BPAY, with multi-signatory approvals for joint and business accounts. Idempotency checks stop the same payment going through twice.",
    problem: "A double tap or a network retry can turn one payment into two. Joint and business accounts add a second risk, because some payments need more than one person to approve them.",
    approach: "Repeated requests are caught before the ledger is touched, so no money moves twice. A two-step validate and submit flow checks each request, and a multi-signatory workflow handles approvals and rejections.",
    part: "I built ASP.NET Core BFF services and React flows, owned the multi-signatory approval feature end to end, and automated CI/CD with GitHub Actions.",
    stack: ["C#", "ASP.NET Core", "React", "Redux Saga", "FluentValidation", "Azure App Service", "GitHub Actions"],
  },
  {
    title: "International money transfer",
    area: "Payments",
    text: "Cross-border transfers with payment validation, real-time exchange rates and payment tracking, moving from a React and Redux app to server-rendered Next.js.",
    problem: "An overseas transfer depends on correct recipient details, a live exchange rate and a status the customer can follow.",
    approach: "Server-rendered Next.js and TypeScript in front of a .NET 8 API, with real-time exchange rate quotes, SWIFT payment tracking, behavioral risk scoring and ISO 20022 payment messages.",
    part: "I built the transfer flows in Next.js, TypeScript and GraphQL, worked on the .NET 8 API, and integrated exchange rate quotes, payment tracking and ISO 20022 messages.",
    stack: ["Next.js", "TypeScript", ".NET 8", "GraphQL", "Oracle", "Kafka", "ISO 20022"],
  },
  {
    title: "Customer complaint router",
    area: "Agentic AI",
    text: "A real-time triage agent that classifies complaints by urgency and regulatory intent, with fallback routing, rate limiting, PII masking and full telemetry.",
    problem: "Complaints arrive as free text. An urgent or regulated one can look just like a routine one.",
    approach: "The agent reads each complaint and returns a structured classification. A gateway in front of the model masks personal data, limits request rates and falls back to another route on failure. Langfuse records the telemetry.",
    part: "I built the triage agent with Pydantic AI and Claude, then added the gateway and the telemetry.",
    stack: ["Pydantic AI", "Claude on AWS Bedrock", "Portkey Gateway", "Langfuse"],
  },
  {
    title: "Engineering assistant and code audit",
    area: "Agentic AI",
    text: "A Copilot agent that writes sprint reports, syncs Jira and drafts release notes, plus a RAG-based tool that checks pull requests for missing tests and compliance gaps before deployment.",
    result: "About 4 developer hours saved each week",
    stack: ["M365 Copilot Studio", "Next.js", "pgvector", "Function calling", "Azure", "AWS"],
  },
];

export const experience = [
  {
    period: "Mar 2023 – Present",
    role: "Full-Stack Engineer (IT Analyst)",
    company: "Tata Consultancy Services",
    note: "Client: a major Australian bank",
    points: [
      "Building trade finance journeys with Next.js and NestJS.",
      "Built ASP.NET Core BFF services and React flows for domestic payments, and owned the multi-signatory approval feature end to end.",
      "Built international transfer flows with Next.js, GraphQL and a .NET 8 API.",
      "Automated CI/CD with GitHub Actions for zero-downtime releases to AWS ECS Fargate and Azure App Services.",
      "Built AI agents for complaint triage, pull request checks and sprint reporting.",
    ],
  },
  {
    period: "Nov 2021 – Feb 2023",
    role: "Software Developer",
    company: "Foray Software Private Limited",
    points: ["Built modular React components and managed Azure App Service CI/CD pipelines, making release cycles 25% faster."],
  },
  {
    period: "Apr 2019 – Oct 2021",
    role: "Developer",
    company: "Doozie Software Solutions",
    points: ["Developed dynamic websites with WordPress and Laravel for e-commerce and education clients, delivering 10+ projects from UI to backend integration and deployment."],
  },
  {
    period: "Oct 2018 – Jan 2019",
    role: "Frontend Developer",
    company: "Nvest Global Enterprises Inc.",
    points: ["Developed responsive financial dashboards and market data tickers with JavaScript and modular CSS."],
  },
  {
    period: "Jul 2017 – Aug 2018",
    role: "Web Developer",
    company: "Ethical Solution",
    points: ["Delivered custom responsive websites for multiple local businesses."],
  },
];

export const skills = [
  { group: "Agentic AI and LLMs", items: ["Pydantic AI", "Claude on AWS Bedrock", "Portkey AI Gateway", "Langfuse", "M365 Copilot Studio", "RAG", "Function calling", "pgvector"] },
  { group: "Backend", items: ["C#", ".NET 8", ".NET Core", "ASP.NET Core Web API", "FluentValidation", "NestJS", "Node.js", "Python", "REST", "GraphQL", "Microservices", "BFF", "Event-driven architecture"] },
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux Toolkit", "Redux Saga", "Zustand", "Tailwind CSS", "WCAG 2.1 AA"] },
  { group: "Cloud and DevOps", items: ["AWS ECS Fargate", "Lambda", "S3", "Azure App Services", "Azure Functions", "Azure Pipelines", "Key Vault", "Docker", "GitHub Actions"] },
  { group: "Data and quality", items: ["Oracle", "PostgreSQL (Aurora)", "Kafka", "xUnit", "NUnit", "Jest", "React Testing Library", "SonarQube", "Snyk", "Honeycomb"] },
  { group: "Web foundations", items: ["Laravel", "WordPress", "SEO", "UI/UX design", "Web design"] },
];

// Add a verification link to any entry: { name: "...", href: "https://..." }
export const certifications: { name: string; href?: string }[] = [
  { name: "Claude Certified Developer – Foundations (CCDV-F)" },
  { name: "Microsoft Certified: Azure Developer Associate (AZ-204)" },
  { name: "AWS Certified Developer – Associate" },
  { name: "AWS Certified Machine Learning Engineer – Associate" },
  { name: "GitHub Certified: Agentic AI Developer" },
  { name: "GitHub Certifications: Advanced Security, Copilot, Actions, Foundations" },
  { name: "Microsoft Certified: Azure AI Engineer Associate (AI-102), Dec 2025 – Dec 2026" },
];

// The home page shows only the first entry; the resume shows all of them.
export const education = [
  { degree: "Master of Computer Applications (MCA)", school: "Graphic Era University, Dehradun", period: "2015 – 2017", note: "CGPA 8.11 / 10" },
  { degree: "PGDCA", school: "Dr. C.V. Raman University, Bilaspur", period: "2014 – 2015" },
  { degree: "Bachelor of Computer Applications (BCA)", school: "U.P.R.T.O.U., Allahabad", period: "2011 – 2014" },
];

// `href` is set only for sites that were online when last checked (1 Jan 2027).
export const sites: { name: string; image: string; href?: string }[] = [
  { name: "Hideitalia", image: "hideitalia", href: "https://hideitalia.com/" },
  { name: "Sivaltech", image: "sivaltechimg", href: "https://sivaltech.com/" },
  { name: "Pneumec Kontrolls", image: "pneumec_kontrolls", href: "https://pneumec.in/" },
  { name: "Syzygy", image: "syzygy", href: "http://syzygystructures.com/" },
  { name: "Anusha Foundation", image: "anusha", href: "http://anushafoundation.org/" },
  { name: "Jiti Works", image: "jiti_works" },
  { name: "Heetu", image: "heetu" },
  { name: "Msilke", image: "msilke" },
  { name: "Nvest Weekly", image: "nvestweekly" },
  { name: "Enstructura", image: "enstructura" },
  { name: "Kpack", image: "kpack" },
  { name: "Ethical", image: "ethical" },
  { name: "Eltrac", image: "eltrac" },
  { name: "Siddhivinayaka", image: "siddhivinayaka" },
  { name: "Jolly Day Creators", image: "jollydaycreators" },
  { name: "Pratham IES", image: "prathamies" },
  { name: "Prathama IES", image: "prathama_ies" },
  { name: "Rajdeep", image: "rajdeep" },
  { name: "Riya Fire", image: "riya_fire" },
  { name: "Souza Technology", image: "souzatechnologies" },
  { name: "Vidya-aarambha", image: "vidyaaarambha" },
  { name: "Bangalorean", image: "bangalorean" },
  { name: "Dooziesoft", image: "dooziesoftwp" },
  { name: "Vaagartha", image: "vaagarthawp" },
  { name: "Pwf", image: "pwf" },
  { name: "Myhub", image: "myhub" },
  { name: "Dolpin Connects", image: "dolpin_connects" },
  { name: "Suprabha Financial", image: "suprabha" },
  { name: "Dakshin Ganga", image: "dakshin_ganga" },
  { name: "Anandathirtha Vidyalaya", image: "anand_tirtha" },
  { name: "Hiaharohalli", image: "hiaharohalli" },
  { name: "Marvin Lifestyle", image: "marvin_lifestyle" },
  { name: "Western Colour", image: "western_colour" },
  { name: "DM CNC", image: "deeyem" },
  { name: "Fight Covid-19", image: "fightcovid19" },
  { name: "Dooziesoft Onepage", image: "dooziesoft_onepage" },
];
