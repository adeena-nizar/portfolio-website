import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function Workshops() {
  const workshops = [
    {
      title: "Cybersecurity Workshop",
      role: "Participant",
      description: "Gained hands-on exposure to cybersecurity concepts including threat analysis, safe digital practices, and foundational security principles.",
    },
    {
      title: "Editing Workshop",
      role: "Participant",
      description: "Developed skills in content editing, visual storytelling, and the craft of refining ideas into clear, compelling communication.",
    },
    {
      title: "Ideathon",
      role: "Participant",
      description: "Took part in a structured ideation challenge — brainstormed, developed, and pitched creative solutions to real-world problems.",
    },
  ];

  return (
    <section className="w-full py-24 md:py-32 relative bg-card/30 border-y border-border/50" id="workshops">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-primary font-mono text-xl md:text-2xl mr-2">06.</span> Workshops & Events
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="space-y-6">
          {workshops.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Desktop Layout */}
              <div className="group hidden md:flex items-start gap-6 p-6 rounded-2xl hover:bg-card/70 transition-colors border border-transparent hover:border-border">
                <div className="mt-1 w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-secondary font-medium mb-3 text-sm">{item.role}</div>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>

              {/* Mobile Layout */}
              <div className="md:hidden p-5 rounded-2xl bg-card border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Zap className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div className="text-secondary font-medium text-sm">{item.role}</div>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
