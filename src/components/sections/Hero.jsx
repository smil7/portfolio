import { motion } from "framer-motion";
import { profile } from "../../data/profile";
import { PitchLines } from "../ui/PitchLines";
import { Button } from "../ui/Button";
import { Ball } from "../ui/Ball";

const pass = (delay) => ({
  initial: { opacity: 0, x: -80 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
});

export const Hero = () => (
  <section
    id="top"
    aria-labelledby="hero-title"
    className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
  >
    {/* Pitch from above, lit by two floodlights: a cool white one and the last of the sunset. */}
    <div aria-hidden="true" className="absolute inset-0 -z-10">
      <PitchLines variant="full" className="absolute inset-0 h-full w-full text-chalk" opacity={0.16} />
      <div className="animate-floodlight absolute -left-1/4 -top-1/3 h-[90vh] w-[90vh] rounded-full bg-[radial-gradient(circle,rgb(242_240_233/0.16),transparent_65%)]" />
      <div className="animate-floodlight absolute -right-1/4 -top-1/4 h-[80vh] w-[80vh] rounded-full bg-[radial-gradient(circle,rgb(255_138_61/0.22),transparent_65%)] [animation-delay:-3s]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-asphalt" />
    </div>

    <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
      <motion.p
        {...pass(0.05)}
        className="mb-4 flex flex-wrap items-center gap-3 font-sub text-sm font-bold uppercase tracking-[0.25em] text-pitch md:text-base"
      >
        <span className="inline-block h-2 w-2 rounded-full bg-pitch shadow-[0_0_12px_rgb(0_255_135)]" aria-hidden="true" />
        {profile.role}
      </motion.p>

      <h1 id="hero-title" className="font-display uppercase leading-[0.85] tracking-tight">
        <motion.span {...pass(0.15)} className="block text-[clamp(4rem,19vw,13rem)] text-chalk">
          {profile.firstName}
        </motion.span>{" "}
        <motion.span {...pass(0.28)} className="block text-[clamp(3.1rem,15vw,11rem)] text-pitch">
          {profile.lastName}
        </motion.span>
      </h1>

      <motion.p {...pass(0.42)} className="mt-6 max-w-2xl font-sub text-lg text-chalk md:text-2xl">
        {profile.headline}
      </motion.p>

      <motion.p {...pass(0.5)} className="mt-4 max-w-2xl text-sm text-chalk-dim md:text-base">
        <span className="font-semibold text-sunset">Open to:</span> {profile.lookingFor.join(" · ")}
      </motion.p>

      <motion.div {...pass(0.6)} className="mt-9 flex flex-wrap gap-3">
        <Button href="#projects">See my work</Button>
        <Button href="#contact" variant="ghost">Contact me</Button>
      </motion.div>
    </div>

    <motion.a
      href="#projects"
      aria-label="Scroll to projects"
      className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
    >
      <Ball className="h-9 w-9 drop-shadow-[0_6px_10px_rgb(0_0_0/0.6)]" />
    </motion.a>
  </section>
);
