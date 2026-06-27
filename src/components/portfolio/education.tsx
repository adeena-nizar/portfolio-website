import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export default function Education() {
  return (
    <section className="w-full py-24 md:py-32 relative bg-card/30 border-y border-border/50" id="education">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-primary font-mono text-xl md:text-2xl mr-2">04.</span> Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="relative pl-8 md:pl-0">
          <div className="absolute left-[15px] md:left-1/2 md:-ml-[1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/50 via-secondary/50 to-transparent" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="relative md:w-1/2 md:pr-12 md:ml-0"
          >
            <div className="absolute left-[-37px] md:left-auto md:right-[-25px] top-6 w-12 h-12 bg-card rounded-full border-4 border-primary flex items-center justify-center z-10 shadow-[0_0_15px_rgba(0,212,255,0.4)]">
              <GraduationCap className="w-5 h-5 text-primary" />
            </div>

            <div className="bg-card border border-border hover:border-primary/30 p-8 rounded-2xl shadow-lg transition-colors group">
              <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                B.Tech Computer Science and Engineering
              </h3>

              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6 font-mono">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> College of Engineering Cherthala
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" /> 2024 – 2028
                </span>
              </div>

              <div>
                <h4 className="font-mono text-sm text-muted-foreground mb-3 uppercase tracking-wider">Relevant Coursework</h4>
                <div className="flex flex-wrap gap-2">
                  {["Data Structures", "DBMS", "Operating Systems", "C Programming", "SQL", "HTML"].map(course => (
                    <span key={course} className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full border border-primary/20">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
