import { motion } from "framer-motion";
import { Telescope, Cpu, PenLine, BrainCircuit } from "lucide-react";

export default function About() {
  const interests = [
    { icon: Telescope, label: "Astronomy" },
    { icon: Cpu, label: "Technology" },
    { icon: PenLine, label: "Content Writing" },
    { icon: BrainCircuit, label: "Problem Solving" },
  ];

  return (
    <section className="w-full py-24 md:py-32 relative bg-card/30 border-y border-border/50" id="about">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-primary font-mono text-xl md:text-2xl mr-2">01.</span> About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              Hi, I'm Adeena — a B.Tech Computer Science student at College of Engineering Cherthala, currently in my third year. I'm drawn to the logic that powers everything around us, from operating systems to databases to the web.
            </p>
            <p>
              Outside of coursework, I find myself thinking about stars, writing, and the endless ways technology shapes how we see the world. I enjoy exploring ideas across disciplines and believe the best solutions come from curious minds.
            </p>

            <div className="pt-6">
              <h3 className="font-mono text-sm text-muted-foreground uppercase tracking-wider mb-4">Interests</h3>
              <div className="grid grid-cols-2 gap-3">
                {interests.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-colors"
                  >
                    <item.icon className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm font-medium text-foreground">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative mx-auto w-full max-w-sm aspect-square"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl rotate-6 blur-xl" />
            <div className="absolute inset-0 bg-card border-2 border-border/80 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center group hover:border-primary/50 transition-colors duration-500">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(68,212,255,0.1)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%,100%_100%] bg-[position:200%_0,0_0] bg-no-repeat transition-[background-position_0s_ease] hover:bg-[position:-100%_0,0_0] hover:duration-[1500ms]" />
              <div className="relative font-mono text-sm text-primary/80 leading-tight p-8 whitespace-pre opacity-50 group-hover:opacity-100 transition-opacity">
                {`class Adeena {
  major = "CS Engineering";
  year = "Third Year";
  college = "CEC";

  interests = [
    "Astronomy",
    "Technology",
    "Writing",
    "Problem Solving"
  ];

  currentlyLearning() {
    return "everything";
  }
}`}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
