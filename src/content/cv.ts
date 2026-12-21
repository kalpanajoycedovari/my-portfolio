import { z } from "zod";

const text = z.string().min(1);
const list = z.array(text).min(1);
const httpsUrl = z.url({ protocol: /^https$/ });

export const cvSchema = z.strictObject({
  name: text,
  title: text,
  location: text,
  links: z.strictObject({
    linkedin: httpsUrl,
    github: httpsUrl,
  }),
  summary: text,
  skills: z.strictObject({
    "Programming": list,
    "AI Engineering": list,
    "Software Engineering": list,
    "Data and Deployment": list,
  }),
  experience: z.array(z.strictObject({
    role: text,
    company: text,
    dates: text,
    highlights: list,
  })).min(1),
  education: z.array(z.strictObject({
    degree: text,
    university: text,
    dates: text,
  })).min(1),
  projects: z.array(z.strictObject({
    name: text,
    year: z.string().regex(/^\d{4}$/),
    tagline: text,
    keyTools: list,
    pipeline: z.array(z.strictObject({ label: text, evidence: text })).min(1).optional(),
    stack: list,
    demo: httpsUrl.optional(),
    github: httpsUrl.optional(),
    highlights: list,
  })).min(1),
  languages: list,
});

export type CV = z.infer<typeof cvSchema>;

export const cv: CV = {
  name: "Kalpana Joyce Dovari",
  title: "AI Engineer",
  // Shown on the portfolio only. Intentionally omitted from the CV document.
  location: "London, UK",
  links: {
    linkedin: "https://linkedin.com/in/kalpanajoycedovari",
    github: "https://github.com/kalpanajoycedovari"
  },
  summary: "I’m an AI engineer with an MSc in Artificial Intelligence and experience building AI agents, retrieval-augmented generation (RAG) pipelines and workflow automations. At Build Halt, I built a Slack agent that 10+ staff used daily to look up client activity and expenses across internal systems. I’ve worked with customer support teams to automate manual tasks, and teaching Python and Java has helped me explain technical ideas to people with different levels of experience.",
  skills: {
    "Programming": [
      "Python",
      "Java",
      "JavaScript",
      "TypeScript",
      "SQL"
    ],
    "AI Engineering": [
      "LLM agents",
      "RAG",
      "hybrid search (dense retrieval and BM25)",
      "RAG evaluation (RAGAS)",
      "LangChain",
      "LangGraph",
      "n8n",
      "Qdrant"
    ],
    "Software Engineering": [
      "FastAPI",
      "REST API integration",
      "Slack API",
      "Stripe API",
      "pytest",
      "Git",
      "GitHub Actions",
      "Docker",
      "data masking"
    ],
    "Data and Deployment": [
      "PostgreSQL",
      "MongoDB",
      "pandas",
      "scikit-learn",
      "AWS App Runner",
      "Azure Container Apps",
      "Render",
      "Vercel"
    ]
  },
  experience: [
    {
      role: "AI Engineer Intern",
      company: "Build Halt",
      dates: "Jun 2026 – Aug 2026",
      highlights: [
        "Built a Slack agent used daily in production by 10+ staff to look up account activity, updates and expenses without checking several systems by hand.",
        "Developed against masked sample data and mapped fields and IDs to live account records while keeping sensitive fields protected.",
        "Integrated internal APIs and used hybrid search in a RAG pipeline to ground answers in source records. Added Slack usage notifications to track adoption.",
        "Worked on Java engineering tickets alongside a senior engineer."
      ]
    },
    {
      role: "Software Engineer",
      company: "PlanetSpark",
      dates: "Apr 2024 – Apr 2025",
      highlights: [
        "Worked with customer support to build an AI chatbot for teachers, students and parents, reducing support response time by about 40%.",
        "Automated lead routing, demo bookings and follow-up messages for sales and support, reducing manual handoffs.",
        "Integrated payments, WhatsApp and email notifications, and analytics into enrolment. Shipped changes through pull requests and code reviews."
      ]
    },
    {
      role: "Coding Teacher",
      company: "Innovation POD",
      dates: "Sep 2026 – Present",
      highlights: [
        "Teach Python and Java to beginners, adapting explanations to each learner’s pace and guiding them to write their own code."
      ]
    }
  ],
  education: [
    {
      degree: "MSc Artificial Intelligence",
      university: "Northumbria University",
      dates: "May 2025 – Oct 2026"
    },
    {
      degree: "B.Tech in Computer Science and Engineering (AI specialisation)",
      university: "Parul University",
      dates: "2020 – 2024"
    }
  ],
  projects: [
    {
      name: "Dispute Engine",
      tagline: "Stripe chargeback engine",
      keyTools: ["PostgreSQL", "scikit-learn"],
      pipeline: [
        { label: "Stripe webhook", evidence: "verified, idempotent webhooks" },
        { label: "Job queue", evidence: "PostgreSQL job queue with retries" },
        { label: "Win model", evidence: "a calibrated win-probability model" },
        { label: "LLM draft", evidence: "Gated LLM drafts" },
        { label: "Human approval", evidence: "human approval" },
        { label: "Submit", evidence: "exactly-once submission" },
      ],
      year: "2026",
      stack: [
        "Python",
        "FastAPI",
        "PostgreSQL",
        "scikit-learn",
        "Docker"
      ],
      demo: "https://dispute-engine-demo.onrender.com/",
      github: "https://github.com/kalpanajoycedovari/dispute-engine",
      highlights: [
        "Built a Stripe chargeback engine with verified, idempotent webhooks, a PostgreSQL job queue with retries, API reconciliation every 15 minutes, human approval and exactly-once submission.",
        "Trained a calibrated win-probability model on synthetic data (ROC-AUC 0.76 vs 0.67 for the best single rule).",
        "Gated LLM drafts with grounding checks and a template fallback: 40% to 100% grounded, 5 of 5 injections blocked.",
        "Shipped with 126 pytest tests and GitHub Actions CI with secret scanning, deployed on Render with Neon PostgreSQL."
      ]
    },
    {
      name: "Ticket Priority Agent",
      tagline: "Prioritises support tickets",
      keyTools: ["Groq", "pytest"],
      year: "2026",
      stack: [
        "Python",
        "FastAPI",
        "Groq (gpt-oss-120b)",
        "pytest"
      ],
      github: "https://github.com/kalpanajoycedovari/ticket-priority-agent",
      highlights: [
        "Built a FastAPI agent that prioritises support tickets when customer records, monitoring data and service-level agreements disagree.",
        "Scored four prioritisation strategies in Python and used a large language model (LLM) to choose an order and explain the trade-offs.",
        "Verified rankings against policy and explanations against source data, with one retry and human-in-the-loop escalation.",
        "Wrote 19 pytest tests covering scoring, policy rules and API endpoints. Tested ranking stability and tracked token usage, latency and cost per LLM call."
      ]
    },
    {
      name: "Agent Governance Layer",
      tagline: "Audit reports from agent traces",
      keyTools: ["n8n", "Qdrant"],
      year: "2026",
      stack: [
        "Python",
        "FastAPI",
        "n8n",
        "Qdrant",
        "Docker"
      ],
      highlights: [
        "Built a prototype that turns agent execution traces into audit reports for human review.",
        "Implemented rule-based FastAPI checks for log completeness, disclosure, human oversight and personal data leakage, and mapped findings to relevant EU AI Act articles.",
        "Used n8n to route cases for human review. Combined Qdrant vector search and BM25 keyword search to retrieve policy evidence, and packaged the stack with Docker."
      ]
    }
  ],
  languages: [
    "English",
    "Telugu",
    "Hindi"
  ]
};

export const portfolioUrl = "https://my-portfolio-taupe-kappa-13.vercel.app";

export const demoHostingNote = "Free hosting: first load can take up to a minute.";

export const heroClaims = [
  "AI agents",
  "retrieval-augmented generation (RAG) pipelines",
  "workflow automations",
] as const;

export const highlights = [
  { value: "10+", label: "Staff use my Slack agent daily", source: cv.experience[0].company },
  { value: "40%", label: "Faster support response", source: cv.experience[1].company, approximate: true },
  { value: "126", label: "Automated tests shipped", source: cv.projects[0].name },
] as const satisfies ReadonlyArray<{ value: string; label: string; source: string; approximate?: true }>;

export const disputeMetrics = {
  source: cv.projects[0].name,
  items: [
    { label: "ROC-AUC 0.76", evidence: "ROC-AUC 0.76" },
    { label: "100% grounded", evidence: "100% grounded" },
    { label: "5/5 injections blocked", evidence: "5 of 5 injections blocked" },
    { label: "126 tests", evidence: "126 pytest tests" },
  ],
} as const;

export const processSteps = [
  {
    title: "Mask data", description: "Develop against masked sample data.",
    evidence: [{ source: cv.experience[0].company, words: "Developed against masked sample data" }],
  },
  {
    title: "Ground", description: "Hybrid search over source records.",
    evidence: [
      { source: cv.experience[0].company, words: "used hybrid search" },
      { source: cv.experience[0].company, words: "ground answers in source records" },
    ],
  },
  {
    title: "Test", description: "pytest suites and GitHub Actions CI.",
    evidence: [{ source: cv.projects[0].name, words: "pytest tests and GitHub Actions CI" }],
  },
  {
    title: "Ship", description: "Human-in-the-loop review before anything goes out.",
    evidence: [
      { source: cv.projects[0].name, words: "human approval" },
      { source: cv.projects[1].name, words: "human-in-the-loop escalation" },
      { source: cv.projects[2].name, words: "human review" },
    ],
  },
] as const;

const [buildHalt] = cv.experience;

export const buildHaltBannerStats = [
  { value: buildHalt.dates.replace(/ (\d{4})(?= – .*\1$)/, ""), label: buildHalt.company },
  { value: highlights[0].value, label: "Daily users" },
  { value: "Hybrid RAG", label: "Dense + BM25 search" },
] as const;
