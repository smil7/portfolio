import { useCallback, useEffect, useState } from "react";
import { navLinks, profile } from "../../data/profile";
import { MobileMenu } from "./MobileMenu";
import { ScrollBall } from "./ScrollBall";

// Highlights the link for whichever section is in the middle of the screen.
const useActiveSection = (ids) => {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
};

const sectionIds = navLinks.map((l) => l.id);

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen ? "bg-asphalt/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        <a href="#top" className="group flex items-center gap-3" aria-label={`${profile.name}, back to top`}>
          <span className="font-display text-3xl leading-none text-chalk transition-colors group-hover:text-pitch md:text-4xl">
            {profile.initials}
          </span>
          <span className="hidden font-sub text-[11px] font-bold uppercase tracking-[0.3em] text-chalk-dim sm:inline">
            Kickoff
          </span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className={`relative font-sub text-sm font-medium uppercase tracking-wider transition-colors hover:text-pitch ${
                  active === link.id ? "text-pitch" : "text-chalk"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-sunset px-4 py-2 font-sub text-sm font-bold uppercase tracking-wider text-asphalt transition hover:-translate-y-0.5"
            >
              Resume<span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="relative flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-md md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className={`block h-0.5 w-6 bg-chalk transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-chalk transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-chalk transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>
      <ScrollBall />
    </header>
    {/* Outside the header: its backdrop-filter would trap a fixed child inside it. */}
    <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
};
