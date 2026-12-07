// Small football label above a plain heading, e.g. "THE SQUAD" / "Projects".
export const SectionHeading = ({ id, label, title, intro, align = "left" }) => (
  <header className={`mb-10 md:mb-14 ${align === "center" ? "text-center" : ""}`}>
    <p className="font-sub text-xs font-bold uppercase tracking-[0.3em] text-sunset md:text-sm">
      <span aria-hidden="true" className="mr-2 inline-block h-[2px] w-6 translate-y-[-4px] bg-sunset align-middle" />
      {label}
    </p>
    <h2
      id={id}
      className="mt-3 font-display text-5xl uppercase leading-[0.9] tracking-tight text-chalk sm:text-6xl md:text-7xl"
    >
      {title}
    </h2>
    {intro && (
      <p className={`mt-4 max-w-2xl text-base text-chalk-dim md:text-lg ${align === "center" ? "mx-auto" : ""}`}>
        {intro}
      </p>
    )}
  </header>
);
