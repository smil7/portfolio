const tones = {
  pitch: "border-pitch/30 bg-pitch/10 text-pitch",
  sunset: "border-sunset/35 bg-sunset/10 text-sunset",
  chalk: "border-chalk/20 bg-chalk/5 text-chalk",
};

export const Chip = ({ children, tone = "pitch" }) => (
  <li
    className={`inline-flex items-center rounded-full border px-3 py-1 font-sub text-xs font-medium md:text-sm ${tones[tone]}`}
  >
    {children}
  </li>
);

export const ChipList = ({ items, tone, label }) => (
  <ul className="flex flex-wrap gap-2" aria-label={label}>
    {items.map((item) => (
      <Chip key={item} tone={tone}>
        {item}
      </Chip>
    ))}
  </ul>
);
