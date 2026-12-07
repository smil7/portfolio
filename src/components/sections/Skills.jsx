import { motion } from "framer-motion";
import { cardStats, skillGroups } from "../../data/skills";
import { profile } from "../../data/profile";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { ChipList } from "../ui/Chip";
import { Ball } from "../ui/Ball";

// An original "match-day pass" card: cut corner, ticket perforation, stat bars.
const PlayerCard = () => (
  <figure
    className="relative mx-auto w-full max-w-sm overflow-hidden bg-asphalt-3 p-6 text-chalk shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)] transition duration-300 hover:-translate-y-1.5 [clip-path:polygon(0_0,calc(100%-3rem)_0,100%_3rem,100%_100%,0_100%)]"
    aria-labelledby="player-card-name"
  >
    <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-[linear-gradient(90deg,var(--color-pitch),var(--color-sunset))]" />
    <div className="flex items-start justify-between">
      <p className="font-sub text-[11px] font-bold uppercase tracking-[0.3em] text-chalk-dim">Match-day pass · 2026</p>
    </div>

    <div className="mt-5 flex items-center gap-4">
      <div className="relative grid h-20 w-20 shrink-0 place-items-center rounded-full border-2 border-pitch">
        <span className="font-display text-4xl text-chalk">{profile.initials}</span>
        <Ball className="absolute -bottom-1 -right-1 h-7 w-7" />
      </div>
      <div>
        <p id="player-card-name" className="font-display text-4xl uppercase leading-[0.9]">
          {profile.firstName}{" "}
          <br />
          {profile.lastName}
        </p>
      </div>
    </div>

    <p className="mt-4 inline-block rounded bg-pitch px-2.5 py-1 font-sub text-xs font-bold uppercase tracking-wider text-asphalt">
      MLOps / AI Platform
    </p>

    <figcaption className="sr-only">Self-rated skill stats out of 99</figcaption>
    <dl className="mt-6 space-y-3">
      {cardStats.map((s, i) => (
        <div key={s.code} className="grid grid-cols-[2.75rem_1fr_2rem] items-center gap-3">
          <dt className="font-sub text-xs font-bold tracking-wider text-sunset" title={s.label}>
            {s.code}
            <span className="sr-only"> ({s.label})</span>
          </dt>
          <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-chalk/10">
            <motion.div
              className="h-full rounded-full bg-pitch"
              initial={{ width: 0 }}
              whileInView={{ width: `${s.value}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <dd className="text-right font-display text-xl">{s.value}</dd>
        </div>
      ))}
    </dl>

    <div aria-hidden="true" className="relative mt-6 border-t-2 border-dashed border-chalk/20 pt-3">
      <span className="absolute -left-9 -top-3 h-6 w-6 rounded-full bg-asphalt" />
      <span className="absolute -right-9 -top-3 h-6 w-6 rounded-full bg-asphalt" />
      <p className="font-sub text-[10px] uppercase tracking-[0.35em] text-chalk-dim">Admit one · All areas</p>
    </div>
  </figure>
);

export const Skills = () => (
  <section id="skills" aria-labelledby="skills-title" className="relative py-24 md:py-32">
    <div className="mx-auto max-w-7xl px-5 md:px-8">
      <Reveal>
        <SectionHeading id="skills-title" label="Player Card" title="Skills" />
      </Reveal>
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-16">
        <Reveal>
          <PlayerCard />
        </Reveal>
        <div className="grid gap-8 sm:grid-cols-2">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} from={i % 2 ? "right" : "left"} delay={0.05 * i}>
              <h3 className="mb-4 border-b border-chalk/15 pb-2 font-sub text-lg font-bold text-chalk">{g.title}</h3>
              <ChipList items={g.skills} tone={i % 2 ? "sunset" : "pitch"} label={g.title} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);
