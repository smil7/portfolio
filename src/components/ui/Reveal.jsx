import { motion } from "framer-motion";

// Slides content in from the side like a pass across the pitch.
// MotionConfig reducedMotion="user" in App drops the movement for people who ask for less motion.
export const Reveal = ({ children, from = "left", delay = 0, className = "", as = "div" }) => {
  const Tag = motion[as];
  const x = from === "left" ? -64 : from === "right" ? 64 : 0;
  const y = from === "up" ? 32 : 0;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
};
