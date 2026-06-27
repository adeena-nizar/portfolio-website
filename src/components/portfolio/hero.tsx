import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import ParticleBackground from "./particle-background";

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "Computer Science Engineering Student.";

  useEffect(() => {
    let currentText = "";
    let currentIndex = 0;

    const interval = setInterval(() => {
      if (currentIndex < fullText.length) {
        currentText += fullText[currentIndex];
        setText(currentText);
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden" id="hero">
      <ParticleBackground />
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <div className="absolute inset-0 bg-background [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* Glow blobs — smaller and more subtle */}
      <div className="absolute top-1/3 left-1/4 w-48 h-48 md:w-64 md:h-64 bg-primary/15 rounded-full blur-[80px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-1/3 right-1/4 w-48 h-48 md:w-64 md:h-64 bg-secondary/15 rounded-full blur-[80px] pointer-events-none mix-blend-screen" />

      <div className="container relative z-10 px-5 sm:px-8 md:px-12 flex flex-col items-start justify-center max-w-5xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-5 md:mb-6"
        >
          <span className="font-mono text-primary bg-primary/10 px-3 py-1.5 rounded-full text-xs sm:text-sm border border-primary/20 flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5" /> Hello, World
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-4 leading-tight"
        >
          I'm{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            Adeena Nizar
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="h-10 sm:h-12 md:h-16 mb-6 md:mb-8"
        >
          <h2 className="text-base sm:text-xl md:text-3xl lg:text-4xl text-muted-foreground font-medium flex items-center">
            <span className="text-primary font-mono mr-2 md:mr-3">{">"}</span>
            {text}
            <span className="animate-pulse inline-block w-2 h-6 sm:w-2.5 sm:h-7 md:h-9 bg-primary ml-1 translate-y-0.5" />
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-[540px] text-base sm:text-lg md:text-xl text-muted-foreground/90 mb-8 md:mb-10 leading-[1.9]"
        >
          Curious about how things work — from computer systems to the cosmos.
          Building my foundation in CS while exploring where technology meets creativity.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto"
        >
          <Button size="lg" className="text-sm sm:text-base h-12 sm:h-14 px-6 sm:px-8 font-semibold gap-2 group w-full sm:w-auto hover:shadow-[0_0_20px_rgba(0,212,255,0.5)] transition-all" asChild>
            <a href="#workshops">
              View My Work
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-sm sm:text-base h-12 sm:h-14 px-6 sm:px-8 font-semibold border-muted-foreground/30 hover:bg-card w-full sm:w-auto"
            asChild
          >
            <a href="#contact">Contact Me</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
