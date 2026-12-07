import { useEffect, useState } from "react";
import { navLinks, profile } from "../../data/profile";

const pad = (n) => String(n).padStart(2, "0");

// Scoreboard-style clock showing the visitor's own local time.
const MatchClock = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="inline-flex items-center gap-3 rounded-md border border-chalk/15 bg-asphalt px-3 py-2 font-mono text-sm">
      <span className="flex items-center gap-1.5 font-sub text-[11px] font-bold uppercase tracking-[0.2em] text-sunset">
        <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-sunset" />
        Live
      </span>
      {/* Ticking text is hidden from screen readers so it isn't announced every second. */}
      <time aria-hidden="true" className="tabular-nums text-pitch" dateTime={now.toISOString()}>
        {pad(now.getHours())}:{pad(now.getMinutes())}:{pad(now.getSeconds())}
      </time>
      <span className="sr-only">Your local time</span>
    </div>
  );
};

export const Footer = () => (
  <footer className="border-t border-chalk/10 bg-asphalt-2/60">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1fr_auto_auto] md:items-start md:px-8">
      <div>
        <a href="#top" className="font-display text-5xl leading-none text-chalk hover:text-pitch" aria-label="Back to top">
          {profile.initials}
        </a>
        <p className="mt-3 max-w-xs text-sm text-chalk-dim">
          {profile.name} · {profile.role}
        </p>
        <div className="mt-5">
          <MatchClock />
        </div>
      </div>

      <nav aria-label="Footer">
        <ul className="grid grid-cols-2 gap-x-8 gap-y-2 font-sub text-sm">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="text-chalk-dim hover:text-pitch">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="space-y-2 font-sub text-sm">
        <li>
          <a href={`mailto:${profile.email}`} className="text-chalk-dim hover:text-pitch">Email</a>
        </li>
        <li>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="text-chalk-dim hover:text-pitch">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="text-chalk-dim hover:text-pitch">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </div>
    <div className="border-t border-chalk/10">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-chalk-dim md:flex-row md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Credits: all pitch, ball and card illustrations are original SVG. No stock photos used.</p>
      </div>
    </div>
  </footer>
);
