// All text on the site lives here. Edit this file to update the portfolio.

export const profile = {
  name: "Vishnu Prakash Dwivedi",
  role: "Full-Stack & AI Systems Engineer",
  location: "Bengaluru, India",
  email: "vishnukushinagar@gmail.com",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/imvishnudwivedi" },
    { label: "GitHub", href: "https://github.com/imvishnudwivedi" },
    { label: "Twitter", href: "https://twitter.com/imvishnudwivedi" },
  ],
  intro:
    "I build digital banking journeys and production AI agents. At Tata Consultancy Services I work on payments for a major Australian bank, using .NET 8, React, Next.js, AWS and Azure.",
};

export const facts = [
  { value: "9 years", label: "building for the web" },
  { value: "14,000+", label: "joint accounts on multi-signatory approvals" },
  { value: "35%", label: "lower initial load latency on money transfers" },
  { value: "40%", label: "less duplicate payload overhead" },
];

export type Work = { title: string; area: string; text: string; problem?: string; approach?: string; part?: string; result?: string; stack: string[] };

export const work: Work[] = [
  {
    title: "Digital banking and payments",
    area: "Payments",
    text: "Domestic payment journeys covering bank transfers, PayID, BPAY and scheduled payments, with multi-signatory approvals for 14,000+ joint accounts. Idempotency checks stop the same payment going through twice.",
    problem: "A double tap or a network retry can turn one payment into two. Joint accounts add a second risk, because some payments need more than one person to approve them.",
    approach: "Repeated requests are caught before the ledger is touched, so no money moves twice. Multi-signatory workflows handle the approvals. DynamoDB TTL and Redis hold short-lived payment state and remove race conditions.",
    part: "I architected the .NET 8 services and React flows, built the multi-signatory workflows, added the caching and automated the CI/CD pipelines.",
    result: "Caching cut duplicate payload overhead by 40%",
    stack: [".NET 8", "C#", "React", "Redux Saga", "AWS ECS", "DynamoDB", "Redis", "Azure DevOps"],
  },
  {
    title: "International money transfer",
    area: "Payments",
    text: "Cross-border transfers with recipient validation, real-time exchange rates and payment tracking, moving from a React and Redux app to server-rendered Next.js.",
    problem: "An overseas transfer depends on correct recipient details, a live exchange rate and a status the customer can follow.",
    approach: "Server-rendered Next.js and TypeScript for a faster first screen, with exchange rate locking, end-to-end payment tracking and ISO 20022 payment messages behind it.",
    part: "I built the transfer flows in Next.js and TypeScript and integrated rate locking, payment tracking and ISO 20022 compliance.",
    result: "35% lower initial load latency",
    stack: ["Next.js", "TypeScript", "React", "Redux Toolkit", ".NET 8", "GraphQL", "Kafka", "ISO 20022"],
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
    text: "A Copilot agent that writes sprint reports, syncs Jira and drafts release notes, plus a multi-agent RAG that checks pull requests for missing tests and compliance gaps before deployment.",
    result: "About 4 developer hours saved each week",
    stack: ["M365 Copilot Studio", "Next.js", "pgvector", "Function calling", "Azure", "AWS"],
  },
];

export const experience = [
  {
    period: "Mar 2023 – Present",
    role: "Full-Stack Engineer",
    company: "Tata Consultancy Services",
    note: "Client: a major Australian bank",
    points: [
      "Architected .NET 8 services and React flows for daily domestic transfers.",
      "Automated CI/CD with Azure DevOps and GitHub Actions for zero-downtime releases to AWS ECS Fargate and Azure App Services.",
      "Built production AI agents for customer and engineering teams.",
    ],
  },
  {
    period: "2021 – 2023",
    role: "Web Developer",
    company: "Foray Software Pvt. Ltd.",
    points: ["Built modular React components and managed Azure App Service CI/CD pipelines, making release cycles 25% faster."],
  },
  {
    period: "2019 – 2021",
    role: "Web Developer",
    company: "Doozie Software Solutions",
    points: ["Delivered web apps with React, Node.js and REST APIs, and kept Azure environments at 99.9% uptime."],
  },
  {
    period: "2017 – 2019",
    role: "Frontend Developer",
    company: "Nvest Global & Ethical",
    points: ["Developed responsive financial dashboards and market data tickers with JavaScript and modular CSS."],
  },
];

export const skills = [
  { group: "Agentic AI and LLMs", items: ["Pydantic AI", "Claude on AWS Bedrock", "Portkey AI Gateway", "Langfuse", "M365 Copilot Studio", "Multi-agent RAG", "Function calling", "pgvector"] },
  { group: "Backend", items: ["C#", ".NET 8", ".NET Core", "Web API / BFF", "REST", "GraphQL", "Event-driven patterns", "Microservices"] },
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Zustand", "Tailwind CSS", "WCAG 2.1 AA"] },
  { group: "Cloud and DevOps", items: ["AWS ECS Fargate", "Lambda", "S3", "SQS FIFO", "Azure App Services", "Azure Functions", "Azure Pipelines", "Key Vault", "Docker", "GitHub Actions"] },
  { group: "Data and quality", items: ["DynamoDB", "PostgreSQL (Aurora)", "Redis", "Kafka", "xUnit", "React Testing Library", "SonarQube", "Snyk", "Honeycomb"] },
  { group: "Web foundations", items: ["Laravel", "WordPress", "SEO", "UI/UX design", "Web design"] },
];

// Add a verification link to any entry: { name: "...", href: "https://..." }
export const certifications: { name: string; href?: string }[] = [
  { name: "Claude Certified Developer – Foundations (CCDV-F)" },
  { name: "Microsoft Certified: Azure Developer Associate (AZ-204)" },
  { name: "AWS Certified Developer – Associate" },
  { name: "GitHub Certified: Agentic AI Dev & Copilot Credential" },
  { name: "GitHub Actions CI/CD Specialist" },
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
