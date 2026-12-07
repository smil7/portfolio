import { useState } from "react";
import { projects } from "../../data/projects";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { TacticalBoard } from "./projects/TacticalBoard";
import { ProjectCard } from "./projects/ProjectCard";

export const Projects = () => {
  const [selectedId, setSelectedId] = useState(projects[0].id);

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading
            id="projects-title"
            label="The Squad"
            title="Projects"
            intro="Seven projects, one team. Hover, tap or tab to a player to see what it does, the stack behind it, and the code."
          />
        </Reveal>

        {/* Tactical board from 768px up */}
        <Reveal from="right" className="hidden md:block">
          <TacticalBoard projects={projects} selectedId={selectedId} onSelect={setSelectedId} />
        </Reveal>

        {/* Plain stacked list on phones */}
        <ul className="grid gap-5 md:hidden">
          {projects.map((p, i) => (
            <li key={p.id}>
              <Reveal from={i % 2 ? "right" : "left"}>
                <ProjectCard project={p} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
