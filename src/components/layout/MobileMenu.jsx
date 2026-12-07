import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, profile } from "../../data/profile";
import { PitchLines } from "../ui/PitchLines";

export const MobileMenu = ({ open, onClose }) => {
  const firstLink = useRef(null);

  const panel = useRef(null);

  // Lock page scroll, move focus in, keep Tab inside the menu, close on Escape,
  // and hand focus back to whatever opened the menu.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const items = panel.current.querySelectorAll("a, button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      opener?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col justify-center overflow-hidden bg-asphalt px-8 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="absolute inset-x-0 top-0 flex h-16 items-center justify-between px-5">
            <span aria-hidden="true" className="font-display text-3xl leading-none text-chalk">{profile.initials}</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="grid h-11 w-11 place-items-center rounded-md text-3xl leading-none text-chalk hover:text-pitch"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <PitchLines variant="circle" className="absolute -right-40 top-1/2 h-[520px] w-[520px] -translate-y-1/2 text-chalk" opacity={0.08} />
          <p className="mb-6 font-sub text-xs font-bold uppercase tracking-[0.3em] text-sunset">Team sheet</p>
          <ul className="relative space-y-2">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.id}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i, ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
              >
                <a
                  ref={i === 0 ? firstLink : undefined}
                  href={`#${link.id}`}
                  onClick={onClose}
                  className="flex items-baseline gap-4 py-1 font-display text-5xl uppercase text-chalk hover:text-pitch"
                >
                  <span className="font-sub text-sm text-chalk-dim">{String(i + 1).padStart(2, "0")}</span>
                  {link.label}
                </a>
              </motion.li>
            ))}
          </ul>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="relative mt-10 inline-flex w-fit rounded-md bg-sunset px-6 py-3 font-sub font-bold uppercase tracking-wider text-asphalt"
          >
            Resume<span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
