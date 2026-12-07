import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Ball } from "../ui/Ball";

// Scroll-progress indicator: a ball rolls along a chalk touchline under the navbar.
export const ScrollBall = () => {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  const p = reduce ? scrollYProgress : progress;
  const left = useTransform(p, (v) => `calc(${v * 100}% - ${v * 18}px)`);
  const rotate = useTransform(p, [0, 1], [0, 1440]);
  const fill = useTransform(p, (v) => `${v * 100}%`);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px]" aria-hidden="true">
      <div className="absolute inset-0 bg-chalk/10" />
      <motion.div className="absolute inset-y-0 left-0 bg-pitch" style={{ width: fill }} />
      <motion.div className="absolute top-1/2 -mt-[9px] h-[18px] w-[18px]" style={{ left, rotate: reduce ? 0 : rotate }}>
        <Ball className="h-full w-full drop-shadow-[0_0_6px_rgb(0_255_135/0.6)]" />
      </motion.div>
    </div>
  );
};
