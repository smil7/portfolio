// Personal details shown across the site. Never add a phone number, address or city here.
export const profile = {
  name: "Osama Abdulghani",
  firstName: "Osama",
  lastName: "Abdulghani",
  initials: "OA",
  role: "AI Engineer",
  headline:
    "Engineer mindset, I love to build up the attack and provide assists to the strikers (developpers).",
  lookingFor: [
    "AI Engineer",
    "ML Platform / MLOps Engineer",
    "Forward Deployed / AI Product Engineer",
    "Software Engineer (new grad)",
  ],
  email: "osamaprof17@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/osama-abdulghani-2481bb215/",
    github: "https://github.com/smil7",
  },
  // Put resume.pdf in public/. BASE_URL keeps the path right on GitHub Pages.
  // vite.config.js sets base "/portfolio" (no trailing slash), so add the slash if it's missing.
  resume: `${import.meta.env.BASE_URL.replace(/\/?$/, "/")}resume.pdf`,
  bio: [
    "I'm an engineer who cares about the unglamorous part of AI: getting it out of the notebook and into the hands of people who rely on it every day. I spent a year on Sanofi's AI Platform Development team shipping LLM agent tooling, AWS infrastructure and CI/CD that engineers across the organization now use.",
    "I've finished an M.Eng. in Systems & Technology, specialized in Automation and Smart Systems at McMaster University, after a BSc in Computer Science from the University of Sharjah in the UAE. My favourite part of the job is sitting down with the people who use what I build, hearing where it hurts, and fixing it.",
    "Off the clock you'll find me playing soccer, the game I enjoy most and the reason this site looks like a pitch.",
  ],
  community: [
    "Co-founded a Palestinian Cultural Club at the University of Sharjah and grew it to 300+ members, running large events like Global Days.",
    "Organized events for GDSC and ACM student chapters.",
  ],
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "career", label: "Career" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
