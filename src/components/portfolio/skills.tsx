import { motion } from "framer-motion";
import { SiHtml5 } from "react-icons/si";
import { FaDatabase } from "react-icons/fa";
import { Code2, Binary, HardDrive, Table2 } from "lucide-react";

const skills = [
  { name: "C Programming", icon: Code2 },
  { name: "SQL", icon: FaDatabase },
  { name: "Data Structures", icon: Binary },
  { name: "DBMS", icon: Table2 },
  { name: "Operating Systems", icon: HardDrive },
  { name: "HTML", icon: SiHtml5 },
];

export default function Skills() {
  return (
    <section className="w-full py-24 md:py-32 relative" id="skills">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-primary font-mono text-xl md:text-2xl mr-2">02.</span> Technical Skills
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="flex flex-wrap justify-center gap-5 md:gap-7">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ y: -6 }}
              className="flex flex-col items-center justify-center p-5 min-w-[120px] md:min-w-[140px] rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-[0_0_24px_rgba(0,212,255,0.15)] transition-all group cursor-pointer"
            >
              <skill.icon className="w-9 h-9 md:w-11 md:h-11 mb-3 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
              <span className="text-sm font-medium text-center text-foreground group-hover:text-primary transition-colors">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
