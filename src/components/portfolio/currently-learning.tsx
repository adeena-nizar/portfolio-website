import { motion } from "framer-motion";
import { BookOpen, Lightbulb } from "lucide-react";

const learningItems = [
  {
    topic: "Python Programming",
    description: "Building on my C foundation — learning Python for scripting, data handling, and automation.",
    status: "In Progress",
  },
  {
    topic: "Web Development",
    description: "Expanding beyond HTML into CSS and JavaScript to create interactive, responsive websites.",
    status: "In Progress",
  },
  {
    topic: "Database Design",
    description: "Deepening SQL knowledge and applying DBMS concepts to design efficient, normalised schemas.",
    status: "In Progress",
  },
];

export default function CurrentlyLearning() {
  return (
    <section className="w-full py-24 md:py-32 relative" id="learning">
      <div className="container mx-auto px-5 sm:px-8 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-primary font-mono text-xl md:text-2xl mr-2">03.</span> Currently Learning
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
          <p className="text-muted-foreground text-base md:text-lg max-w-xl mt-2">
            Things I'm actively working through right now — a glimpse into where my focus is.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-5 md:gap-6">
          {learningItems.map((item, index) => (
            <motion.div
              key={item.topic}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-all shadow-sm hover:shadow-[0_8px_24px_-8px_rgba(0,212,255,0.15)]"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <span className={`text-xs font-mono px-2.5 py-1 rounded-full border flex items-center gap-1.5 ${
                  item.status === "In Progress"
                    ? "bg-primary/10 text-primary border-primary/20"
                    : "bg-secondary/10 text-secondary border-secondary/20"
                }`}>
                  <Lightbulb className="w-3 h-3" />
                  {item.status}
                </span>
              </div>

              <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {item.topic}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
