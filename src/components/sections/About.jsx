import { profile } from "../../data/profile";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { PitchLines } from "../ui/PitchLines";

export const About = () => (
  <section id="about" aria-labelledby="about-title" className="relative overflow-hidden py-24 md:py-32">
    <PitchLines
      variant="circle"
      className="pointer-events-none absolute -left-48 top-1/2 h-[720px] w-[720px] -translate-y-1/2 text-chalk"
      opacity={0.06}
    />
    <div className="relative mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
      <div>
        <Reveal>
          <SectionHeading id="about-title" label="Off the Pitch" title="About" />
        </Reveal>
        <Reveal className="space-y-5 text-lg leading-relaxed text-chalk md:text-xl">
          {profile.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
      </div>

      <div className="space-y-6 lg:pt-28">
        <Reveal from="right" className="rounded-xl border border-chalk/10 bg-asphalt-2 p-6 transition duration-300 hover:-translate-y-1 hover:border-sunset/50">
          <h3 className="font-sub text-xs font-bold uppercase tracking-[0.3em] text-sunset">Captain’s armband · Community</h3>
          <ul className="mt-4 space-y-3">
            {profile.community.map((c) => (
              <li key={c} className="relative pl-6 text-chalk-dim">
                <span aria-hidden="true" className="absolute left-0 top-[0.55em] h-2 w-2 rotate-45 bg-sunset" />
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal from="right" delay={0.1} className="rounded-xl border border-chalk/10 bg-asphalt-2 p-6 transition duration-300 hover:-translate-y-1 hover:border-pitch/40">
          <h3 className="font-sub text-xs font-bold uppercase tracking-[0.3em] text-pitch">Scouting report · Looking for</h3>
          <ul className="mt-4 space-y-2 font-sub text-chalk">
            {profile.lookingFor.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  </section>
);
