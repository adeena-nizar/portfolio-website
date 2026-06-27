import { ReactNode } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/portfolio/navbar";
import ScrollProgress from "@/components/portfolio/scroll-progress";
import BackToTop from "@/components/portfolio/back-to-top";

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.25 } },
};

interface PageLayoutProps {
  children: ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary-foreground font-sans">
      <ScrollProgress />
      <Navbar />
      <motion.main
        className="relative z-10 flex flex-col items-center"
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {children}
      </motion.main>
      <BackToTop />
    </div>
  );
}
