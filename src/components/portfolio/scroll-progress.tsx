import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 w-full h-[3px] z-[100]"
      style={{
        scaleX: scrollYProgress,
        transformOrigin: "left",
        background: "linear-gradient(to right, #00d4ff, #7c3aed)",
        boxShadow: "0 0 8px rgba(0,212,255,0.6)",
      }}
    />
  );
}
