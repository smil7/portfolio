// Projects shown on the tactical board ("The Squad").
// To add a project, append an object. Fields:
//   number   shirt number shown on the marker
//   position short position label (GK, CB, CM, ST ...)
//   x, y     place on the board, in % of the pitch (x: left->right, y: own goal (100) -> opponent goal (0))
//   github / demo are optional; leave them out and the button is hidden.
// If you add more than fit the formation, give them free x/y spots: the mobile list shows everything.
export const projects = [
  {
    id: "agent-harness",
    name: "Agent Harness",
    number: 9,
    position: "ST",
    x: 50,
    y: 16,
    description:
      "An agent harness with an MCP tool loop, tool discovery, a turn cap, per-call token and cost logging, context compaction, and 15 tests in CI.",
    stack: ["Python", "MCP (FastMCP)", "Anthropic API", "pytest", "GitHub Actions"],
    github: "https://github.com/smil7/agent-harness",
  },
  {
    id: "job-tracker",
    name: "Job Tracker with AI Resume Review",
    number: 10,
    position: "CAM",
    x: 50,
    y: 38,
    description:
      "An async REST API with LLM resume scoring, tested against a mocked model in GitHub Actions CI.",
    stack: ["FastAPI", "SQLAlchemy", "PostgreSQL", "React", "Docker", "pytest"],
    github: "https://github.com/smil7/job-tracker",
  },
  {
    id: "ai-ta",
    name: "AI Teaching Assistant (RAG)",
    number: 7,
    position: "LW",
    x: 18,
    y: 44,
    description:
      "A retrieval-augmented teaching assistant that answers questions over course material, running a 4-bit Llama 2 on CPU only.",
    stack: ["LangChain", "Chroma", "MiniLM embeddings", "Llama 2 (4-bit)", "CPU-only"],
    github: "https://github.com/smil7/AI-Teaching-Assistant",
  },
  {
    id: "laser",
    name: "LASER",
    number: 11,
    position: "RW",
    x: 82,
    y: 44,
    description:
      "Lecture summarization: compared ASR models and picked Whisper, then built a BART summarization and segmentation pipeline presented at university competitions.",
    stack: ["Whisper", "BART", "PyTorch", "Transformers"],
    github: "https://github.com/YaserAlOsh/LASER",
  },
  {
    id: "demand-forecasting",
    name: "Retail Demand Forecasting",
    number: 8,
    position: "CB",
    x: 32,
    y: 70,
    description:
      "LightGBM demand forecasting on 17.7M rows of supermarket scanner data, cutting WAPE by 48% against a seasonal-naive baseline.",
    stack: ["Python", "pandas", "LightGBM", "statsmodels"],
    github: "https://github.com/smil7/beverage-demand-elasticity",
  },
  {
    id: "smartspace",
    name: "SMARTSpace (IoT)",
    number: 5,
    position: "CB",
    x: 68,
    y: 70,
    description:
      "An IoT environmental control system that monitors, adjusts and secures a space such as a home or office.",
    stack: ["IoT", "Raspberry Pi", "Node.js", "PyTorch"],
    github: "https://github.com/smil7/SMARTSpace",
  },
  {
    id: "trash-classifier",
    name: "Raspberry Pi Trash Classifier",
    number: 1,
    position: "GK",
    x: 50,
    y: 89,
    description:
      "An on-device classifier on a Raspberry Pi with a camera, LCD and LEDs that sorts trash into metal, paper, plastic or general waste.",
    stack: ["Raspberry Pi", "Python", "Computer Vision", "Camera + LCD"],
    github: "https://github.com/YaserAlOsh/trash_classifier",
  },
];
