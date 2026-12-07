// "Transfer History": newest first.
export const career = [
  {
    id: "sanofi",
    years: "2025–26",
    period: "Sep 2025 – Aug 2026",
    club: "Sanofi",
    location: "Toronto",
    position: "MLOps / AI Platform Engineer Intern",
    summary:
      "On Sanofi’s MLOps Core Platform team I built LLMScanner, a multi-agent LLM tool on AWS Bedrock that scans code repositories and is used by 30+ engineers across 3 regions, and made its answers reliable with multi-step prompt chains, CloudWatch tracing and Bedrock Guardrails. I re-architected TraceReview, an AI-agent review platform (FastAPI, React/TypeScript, Snowflake, DynamoDB), and led its move from Kubernetes to ECS Fargate with Terraform. I also shipped a production SageMaker pipeline on Snowflake data across DEV, UAT and PROD, cleared all 8 high-risk SAST alerts and 11 of 12 SCA alerts in a production repo, and turned a Playwright end-to-end suite into a required CI/CD release gate."
  },
  {
    id: "simavai",
    years: "2025",
    period: "Jan – Aug 2025",
    club: "Simavai",
    location: "Remote",
    position: "AI Software Engineer Intern",
    summary:
      "I shipped agent features for a GPT-4o chatbot built with React, LangChain and LangGraph, including graphing and auto-run simulations. I added support for 4 languages, with prompts evaluated in each one, plus voice control, and demoed every release directly to the CEO and the Sales lead."
  },
  {
    id: "uos-research",
    years: "2023–24",
    period: "Aug 2023 – Feb 2024",
    club: "University of Sharjah",
    location: "Sharjah, UAE",
    position: "Research Assistant",
    summary:
      "I built a private chat-with-your-files RAG API with Flask and LangChain on locally hosted Llama and Mistral models, so people could ask questions about sensitive documents without anything ever leaving the server."
  },
  {
    id: "saal",
    years: "2023",
    period: "May – Jul 2023",
    club: "Saal.ai",
    location: "Abu Dhabi",
    position: "Machine Learning Intern",
    summary:
      "I fine-tuned three BERT-family text classifiers (BERT, DistilBERT and RoBERTa) on 2,000+ products and served them through a Flask inference pipeline that made the models easy to use."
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
