import { trophies } from "../../data/trophies";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

const Cup = () => (
  <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true" focusable="false">
    <path d="M14 6h20v10a10 10 0 0 1-20 0V6z" fill="var(--color-sunset)" />
    <path d="M14 9H7v3a7 7 0 0 0 7 7M34 9h7v3a7 7 0 0 1-7 7" fill="none" stroke="var(--color-sunset)" strokeWidth="2.5" />
    <rect x="21" y="26" width="6" height="8" fill="var(--color-sunset)" />
    <rect x="15" y="34" width="18" height="6" rx="1" fill="var(--color-chalk)" />
  </svg>
);

const Medal = () => (
  <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true" focusable="false">
    <path d="M14 4h8l4 14h-8zM34 4h-8l-4 14h8z" fill="var(--color-pitch)" />
    <circle cx="24" cy="30" r="12" fill="var(--color-chalk)" />
    <circle cx="24" cy="30" r="7" fill="none" stroke="var(--color-asphalt)" strokeWidth="2" />
  </svg>
);

export const Trophies = () => (
  <section id="trophies" aria-labelledby="trophies-title" className="relative py-24 md:py-32">
    <div className="mx-auto max-w-7xl px-5 md:px-8">
      <Reveal>
        <SectionHeading id="trophies-title" label="Trophy Cabinet" title="Certifications & Publication" />
      </Reveal>
      <ul className="grid gap-5 md:grid-cols-3">
        {trophies.map((t, i) => {
          const Body = (
            <>
              {t.kind === "Publication" ? <Cup /> : <Medal />}
              <p className="mt-5 font-sub text-xs font-bold uppercase tracking-[0.25em] text-sunset">
                {t.kind}
                {t.year ? ` · ${t.year}` : ""}
              </p>
              <h3 className="mt-2 font-sub text-xl font-bold leading-snug text-chalk">{t.title}</h3>
              <p className="mt-2 text-sm text-chalk-dim">{t.issuer}</p>
              {t.url && (
                <p className="mt-4 font-sub text-sm font-bold uppercase tracking-wider text-pitch">
                  Read on Springer <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </p>
              )}
            </>
          );
          const cls =
            "block h-full rounded-xl border border-chalk/10 bg-asphalt-2 p-6 transition duration-300 hover:-translate-y-1 hover:border-pitch/40 hover:shadow-[0_18px_40px_-20px_rgb(0_255_135/0.35)]";
          return (
            <Reveal as="li" key={t.id} from="up" delay={0.08 * i}>
              {t.url ? (
                <a href={t.url} target="_blank" rel="noopener noreferrer" className={cls}>
                  {Body}
                </a>
              ) : (
                <div className={cls}>{Body}</div>
              )}
            </Reveal>
          );
        })}
      </ul>
    </div>
  </section>
);
