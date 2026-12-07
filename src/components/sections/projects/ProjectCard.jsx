import { ChipList } from "../../ui/Chip";

const LinkOut = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 rounded-md border border-chalk/30 px-4 py-2 font-sub text-sm font-bold uppercase tracking-wider text-chalk transition hover:border-pitch hover:text-pitch"
  >
    {children}
    <span aria-hidden="true">↗</span>
    <span className="sr-only"> (opens in a new tab)</span>
  </a>
);

// One project. Used both in the board's side panel and in the mobile list.
export const ProjectCard = ({ project, headingLevel = 3, className = "" }) => {
  const H = `h${headingLevel}`;
  return (
    <article
      className={`relative rounded-xl border border-chalk/10 bg-asphalt-2 p-6 transition duration-300 hover:-translate-y-1 hover:border-pitch/40 hover:shadow-[0_18px_40px_-20px_rgb(0_255_135/0.35)] ${className}`}
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-pitch font-display text-xl text-asphalt">
          {project.number}
        </span>
        <span className="font-sub text-xs font-bold uppercase tracking-[0.25em] text-sunset">{project.position}</span>
      </div>
      <H className="font-display text-3xl uppercase leading-none text-chalk">{project.name}</H>
      <p className="mt-3 text-chalk-dim">{project.description}</p>
      <div className="mt-5">
        <ChipList items={project.stack} label={`${project.name} tech stack`} />
      </div>
      {(project.github || project.demo) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {project.github && <LinkOut href={project.github}>GitHub</LinkOut>}
          {project.demo && <LinkOut href={project.demo}>Demo</LinkOut>}
        </div>
      )}
    </article>
  );
};
