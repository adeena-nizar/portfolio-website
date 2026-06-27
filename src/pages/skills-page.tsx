import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Code2, Binary, HardDrive, Table2 } from "lucide-react";
import { SiHtml5 } from "react-icons/si";
import { FaDatabase } from "react-icons/fa";
import PageLayout from "@/components/portfolio/page-layout";

const skills = [
  {
    name: "C Programming",
    icon: Code2,
    color: "#00d4ff",
    level: "Intermediate",
    description:
      "Core language learned in first year. Comfortable with pointers, memory management, functions, and structured problem solving.",
    topics: ["Pointers & Memory", "Data Types", "Functions", "File I/O", "Structures"],
  },
  {
    name: "SQL",
    icon: FaDatabase,
    color: "#4479A1",
    level: "Intermediate",
    description:
      "Writing queries for data retrieval, filtering, aggregation, and joins. Applied in DBMS coursework and projects.",
    topics: ["SELECT & JOINs", "Aggregation", "Subqueries", "DDL & DML", "Constraints"],
  },
  {
    name: "Data Structures",
    icon: Binary,
    color: "#7c3aed",
    level: "Learning",
    description:
      "Studying arrays, linked lists, stacks, queues, trees, and graphs — understanding their use cases and trade-offs.",
    topics: ["Arrays & Linked Lists", "Stacks & Queues", "Trees", "Graphs", "Sorting"],
  },
  {
    name: "DBMS",
    icon: Table2,
    color: "#6366f1",
    level: "Intermediate",
    description:
      "Database management fundamentals including ER modeling, normalisation, transactions, and concurrency.",
    topics: ["ER Diagrams", "Normalisation", "Transactions", "ACID Properties", "Indexing"],
  },
  {
    name: "Operating Systems",
    icon: HardDrive,
    color: "#22c55e",
    level: "Learning",
    description:
      "Understanding how an OS works — process management, scheduling, memory management, and file systems.",
    topics: ["Process Management", "CPU Scheduling", "Memory Management", "Deadlocks", "File Systems"],
  },
  {
    name: "HTML",
    icon: SiHtml5,
    color: "#e34c26",
    level: "Beginner",
    description:
      "Foundation of web development — building semantic, accessible page structures and understanding the DOM.",
    topics: ["Semantic Tags", "Forms", "Tables", "Links & Media", "DOM Basics"],
  },
];

const levelColor: Record<string, string> = {
  Intermediate: "bg-primary/10 text-primary border-primary/20",
  Learning: "bg-secondary/10 text-secondary border-secondary/20",
  Beginner: "bg-muted text-muted-foreground border-border",
};

export default function SkillsPage() {
  return (
    <PageLayout>
      <div className="w-full pt-32 pb-28 md:pt-40 md:pb-36 px-5 sm:px-8 md:px-12 max-w-5xl mx-auto">
        {/* Back breadcrumb */}
        <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-mono mb-10 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mb-16"
        >
          <span className="font-mono text-primary text-base md:text-lg">02.</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-1 mb-4">Technical Skills</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-6" />
          <p className="text-muted-foreground text-base md:text-lg max-w-xl leading-[1.8]">
            A detailed look at what I know, what I'm learning, and the specific topics I've covered in each area.
          </p>
        </motion.div>

        {/* Skill cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.07 }}
              whileHover={{ y: -4 }}
              className="group rounded-2xl p-[1px] bg-gradient-to-br from-border via-transparent to-border hover:from-primary/40 hover:to-secondary/20 transition-all"
            >
              <div className="rounded-2xl bg-card p-6 h-full">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center"
                    style={{ color: skill.color }}>
                    <skill.icon className="w-6 h-6" />
                  </div>
                  <span className={`text-xs font-mono px-2.5 py-1 rounded-full border ${levelColor[skill.level]}`}>
                    {skill.level}
                  </span>
                </div>

                <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {skill.name}
                </h2>
                <p className="text-sm text-muted-foreground leading-[1.75] mb-5">
                  {skill.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {skill.topics.map(topic => (
                    <span key={topic} className="text-xs px-2.5 py-1 rounded-full bg-background border border-border text-muted-foreground">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
