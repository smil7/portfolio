import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { career, education } from "../../data/career";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { PitchLines } from "../ui/PitchLines";

const TransferRow = ({ item, open, onToggle }) => {
  const panelId = `transfer-${item.id}`;
  return (
    <li className="border-b border-chalk/10">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group grid w-full grid-cols-[4.5rem_1fr_auto] items-center gap-x-4 gap-y-1 py-5 text-left md:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1.2fr)_auto] md:gap-x-8"
        >
          <span className="font-sub text-sm font-bold text-sunset md:text-base">{item.years}</span>
          <span className="font-display text-3xl uppercase leading-none text-chalk transition-colors group-hover:text-pitch md:text-4xl">
            {item.club}
            <span className="mt-1 block font-sub text-xs font-medium normal-case tracking-normal text-chalk-dim md:text-sm">
              {item.location} · {item.period}
            </span>
          </span>
          <span className="col-start-2 row-start-2 font-sub text-sm text-chalk md:col-start-auto md:row-start-auto md:text-base">
            {item.position}
          </span>
          <span
            aria-hidden="true"
            className={`col-start-3 row-span-2 row-start-1 grid h-9 w-9 place-items-center rounded-full border border-chalk/30 text-lg text-chalk transition md:col-start-auto md:row-span-1 md:row-start-auto ${
              open ? "rotate-45 border-pitch text-pitch" : ""
            }`}
          >
            +
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <ul className="space-y-2 pb-6 md:ml-[9rem] md:max-w-3xl">
              {item.bullets.map((b) => (
                <li key={b} className="relative pl-6 text-chalk-dim">
                  <span aria-hidden="true" className="absolute left-0 top-[0.6em] h-2 w-2 rounded-full bg-pitch" />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
};

export const Career = () => {
  const [openId, setOpenId] = useState(career[0].id);

  return (
    <section id="career" aria-labelledby="career-title" className="relative overflow-hidden py-24 md:py-32">
      <PitchLines variant="box" className="pointer-events-none absolute -right-24 top-0 w-[640px] max-w-none text-chalk" opacity={0.07} />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionHeading id="career-title" label="Transfer History" title="Career" />
        </Reveal>

        <Reveal from="right">
          <div
            aria-hidden="true"
            className="hidden grid-cols-[7rem_minmax(0,1fr)_minmax(0,1.2fr)_auto] gap-x-8 border-b-2 border-chalk/30 pb-3 font-sub text-xs font-bold uppercase tracking-[0.25em] text-chalk-dim md:grid"
          >
            <span>Year</span>
            <span>Club</span>
            <span>Position</span>
            <span className="w-9" />
          </div>
          <ul>
            {career.map((item) => (
              <TransferRow
                key={item.id}
                item={item}
                open={openId === item.id}
                onToggle={() => setOpenId((cur) => (cur === item.id ? null : item.id))}
              />
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-16">
          <h3 className="font-sub text-xs font-bold uppercase tracking-[0.3em] text-sunset md:text-sm">Academy · Education</h3>
          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {education.map((e) => (
              <li
                key={e.id}
                className="rounded-xl border border-chalk/10 bg-asphalt-2 p-6 transition duration-300 hover:-translate-y-1 hover:border-pitch/40"
              >
                <p className="font-sub text-sm font-bold text-sunset">{e.years}</p>
                <p className="mt-2 font-display text-3xl uppercase leading-none text-chalk">{e.school}</p>
                <p className="mt-2 font-sub text-chalk">{e.degree}</p>
                <p className="mt-1 text-sm text-chalk-dim">{e.note}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};
