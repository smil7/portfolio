// Player-card ratings (0-99). These are self-ratings: tune them freely.
export const cardStats = [
  { code: "AGT", label: "Agentic AI", value: 90 },
  { code: "PLT", label: "Platform & Cloud", value: 88 },
  { code: "BCK", label: "Backend", value: 85 },
  { code: "QAO", label: "Quality & Ops", value: 87 },
  { code: "DML", label: "Data & ML", value: 84 },
  { code: "TMW", label: "Teamwork", value: 92 },
];

export const skillGroups = [
  {
    title: "Agentic AI & LLMs",
    skills: ["LangChain", "LangGraph", "MCP", "RAG", "FAISS / Chroma", "Bedrock"],
  },
  {
    title: "Platform & Cloud",
    skills: [
      "AWS SageMaker",
      "AWS ECS Fargate",
      "AWS IAM",
      "AWS Secrets Manager",
      "Terraform",
      "Docker",
      "Kubernetes",
      "Snowflake",
      "DynamoDB",
    ],
  },
  {
    title: "Backend & Frontend",
    skills: ["Python", "TypeScript", "SQL", "FastAPI", "React"],
  },
  {
    title: "Quality & Ops",
    skills: [
      "GitHub Actions",
      "Playwright",
      "pytest",
      "MLflow",
      "Weights & Biases",
      "CloudWatch",
      "Grafana",
    ],
  },
];
