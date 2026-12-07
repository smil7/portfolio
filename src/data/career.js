// "Transfer History": newest first.
export const career = [
  {
    id: "sanofi",
    years: "2025–26",
    period: "Sep 2025 – Aug 2026",
    club: "Sanofi",
    location: "Toronto",
    position: "MLOps / AI Platform Engineer Intern",
    bullets: [
      "Built LLMScanner, a multi-agent LLM system on AWS Bedrock used by 30+ engineers in 3 regions, with CloudWatch tracing and Bedrock Guardrails.",
      "Re-architected TraceReview, an AI-agent review platform (FastAPI, React/TS, Snowflake, DynamoDB), and led its move to ECS Fargate with Terraform.",
      "Built a production SageMaker pipeline on Snowflake data across DEV/UAT/PROD, cleared all 8 high SAST and 11 of 12 SCA alerts, and turned a Playwright E2E suite into a CI/CD release gate.",
    ],
  },
  {
    id: "simavai",
    years: "2025",
    period: "Jan – Aug 2025",
    club: "Simavai",
    location: "Remote",
    position: "AI Software Engineer Intern",
    bullets: [
      "Shipped GPT-4o agent features with LangChain and LangGraph.",
      "Wrote multilingual prompts and evaluated them in 4 languages.",
    ],
  },
  {
    id: "uos-research",
    years: "2023–24",
    period: "Aug 2023 – Feb 2024",
    club: "University of Sharjah",
    location: "Sharjah, UAE",
    position: "Research Assistant",
    bullets: [
      "Built a private-document RAG API on local Llama and Mistral models, so sensitive files never left the machine.",
    ],
  },
  {
    id: "saal",
    years: "2023",
    period: "May – Jul 2023",
    club: "Saal.ai",
    location: "Abu Dhabi",
    position: "Machine Learning Intern",
    bullets: [
      "Fine-tuned BERT-family models on 2,000+ products.",
      "Built a Flask inference pipeline around the models.",
    ],
  },
];

// "Academy": education.
export const education = [
  {
    id: "mcmaster",
    years: "2024–2026",
    school: "McMaster University",
    degree: "M.Eng. Systems & Technology",
    note: "4.0 GPA · graduating Dec 2026",
  },
  {
    id: "uos",
    years: "2020–2024",
    school: "University of Sharjah",
    degree: "BSc Computer Science",
    note: "UAE",
  },
];
