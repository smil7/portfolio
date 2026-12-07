import { AnimatePresence, motion } from "framer-motion";
import { ProjectCard } from "./ProjectCard";

// Landscape board, attacking left -> right. Project x/y in data are for a pitch attacking upward,
// so board left = 100 - y and board top = x.
const toBoard = (p) => ({ left: `${100 - p.y}%`, top: `${p.x}%` });

const BoardLines = () => (
  <svg viewBox="0 0 1050 680" className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
    <g className="chalk-line" strokeWidth="2.5" opacity="0.35">
      <rect x="20" y="20" width="1010" height="640" />
      <line x1="525" y1="20" x2="525" y2="660" />
      <circle cx="525" cy="340" r="92" />
      <path d="M20 170 H185 V510 H20" />
      <path d="M20 255 H75 V425 H20" />
      <path d="M185 280 A 92 92 0 0 1 185 400" />
      <path d="M1030 170 H865 V510 H1030" />
      <path d="M1030 255 H975 V425 H1030" />
      <path d="M865 280 A 92 92 0 0 0 865 400" />
    </g>
  </svg>
);

const PlayerMarker = ({ project, selected, onSelect }) => (
  <li className="absolute -translate-x-1/2 -translate-y-1/2" style={toBoard(project)}>
    <button
      type="button"
      aria-pressed={selected}
      aria-controls="squad-detail"
      onClick={() => onSelect(project.id)}
      onMouseEnter={() => onSelect(project.id)}
      onFocus={() => onSelect(project.id)}
      className="group flex flex-col items-center gap-1.5 rounded-lg p-1"
    >
      <span
        className={`grid h-12 w-12 place-items-center rounded-full border-2 font-display text-xl transition duration-200 lg:h-14 lg:w-14 lg:text-2xl ${
          selected
            ? "scale-110 border-pitch bg-pitch text-asphalt shadow-[0_0_0_6px_rgb(0_255_135/0.18),0_0_30px_rgb(0_255_135/0.5)]"
            : "border-chalk/70 bg-asphalt text-chalk group-hover:-translate-y-1 group-hover:border-pitch"
        }`}
      >
        {project.number}
      </span>
      <span
        className={`max-w-[9.5rem] rounded bg-asphalt/85 px-2 py-0.5 text-center font-sub text-[11px] font-bold uppercase leading-tight tracking-wide lg:text-xs ${
          selected ? "text-pitch" : "text-chalk"
        }`}
      >
        {project.name}
      </span>
    </button>
  </li>
);

export const TacticalBoard = ({ projects, selectedId, onSelect }) => {
  const selected = projects.find((p) => p.id === selectedId) ?? projects[0];
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start">
      <div className="relative aspect-[105/68] w-full overflow-hidden rounded-2xl border border-chalk/10 bg-[linear-gradient(90deg,#0f1a13_0_10%,#122018_10%_20%)] bg-[length:20%_100%] shadow-[inset_0_0_80px_rgb(0_0_0/0.6)]">
        <BoardLines />
        <p className="absolute left-4 top-3 font-sub text-[11px] font-bold uppercase tracking-[0.3em] text-chalk-dim">
          Formation 1-2-3-1 · Attacking →
        </p>
        <ul aria-label="Projects in formation" className="absolute inset-0">
          {projects.map((p) => (
            <PlayerMarker key={p.id} project={p} selected={p.id === selected.id} onSelect={onSelect} />
          ))}
        </ul>
      </div>

      <div id="squad-detail" aria-live="polite" className="lg:sticky lg:top-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProjectCard project={selected} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
