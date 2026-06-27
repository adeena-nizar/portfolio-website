import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Zap, Shield, PenLine, Lightbulb } from "lucide-react";
import PageLayout from "@/components/portfolio/page-layout";

const workshops = [
  {
    title: "Cybersecurity Workshop",
    role: "Participant",
    icon: Shield,
    accent: "primary" as const,
    description:
      "Gained hands-on exposure to cybersecurity concepts including threat analysis, safe digital practices, and foundational security principles.",
    takeaways: [
      "Understanding of common cyber threats and attack vectors",
      "Safe digital practices and online security hygiene",
      "Introduction to threat analysis and risk assessment",
      "Awareness of data privacy and protection principles",
    ],
  },
  {
    title: "Editing Workshop",
    role: "Participant",
    icon: PenLine,
    accent: "secondary" as const,
    description:
      "Developed skills in content editing, visual storytelling, and the craft of refining ideas into clear, compelling communication.",
    takeaways: [
      "Principles of clear, concise writing",
      "Visual storytelling and layout fundamentals",
      "Editing for clarity, flow, and impact",
      "Content structuring for different audiences",
    ],
  },
  {
    title: "Ideathon",
    role: "Participant",
    icon: Lightbulb,
    accent: "primary" as const,
    description:
      "Took part in a structured ideation challenge — brainstormed, developed, and pitched creative solutions to real-world problems.",
    takeaways: [
      "Structured problem framing and ideation techniques",
      "Collaborative brainstorming under time constraints",
      "Pitching ideas clearly and confidently",
      "Translating raw ideas into actionable proposals",
    ],
  },
];

export default function WorkshopsPage() {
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
          <span className="font-mono text-primary text-base md:text-lg">06.</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-1 mb-4">Workshops & Events</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-6" />
          <p className="text-muted-foreground text-base md:text-lg max-w-xl leading-[1.8]">
            Events I've attended and what I took away from each — learning beyond the classroom.
          </p>
        </motion.div>

        {/* Workshop cards */}
        <div className="flex flex-col gap-8">
          {workshops.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              whileHover={{ y: -3 }}
              className={`rounded-2xl p-[1px] transition-all
                ${item.accent === "primary"
                  ? "bg-gradient-to-br from-primary/30 via-transparent to-primary/10 hover:from-primary/50"
                  : "bg-gradient-to-br from-secondary/30 via-transparent to-secondary/10 hover:from-secondary/50"
                }`}
            >
              <div className="rounded-2xl bg-card p-7 md:p-9">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-5">
                  <div className={`w-13 h-13 w-12 h-12 rounded-xl flex items-center justify-center border shrink-0
                    ${item.accent === "primary"
                      ? "bg-primary/10 border-primary/20 text-primary"
                      : "bg-secondary/10 border-secondary/20 text-secondary"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className={`text-xs font-mono px-2.5 py-1 rounded-full border
                      ${item.accent === "primary"
                        ? "bg-primary/10 text-primary border-primary/20"
                        : "bg-secondary/10 text-secondary border-secondary/20"
                      }`}>
                      {item.role}
                    </span>
                  </div>
                </div>

                <h2 className="text-2xl md:text-3xl font-extrabold mb-3 text-foreground">
                  {item.title}
                </h2>
                <p className="text-muted-foreground leading-[1.8] mb-7 max-w-2xl">
                  {item.description}
                </p>

                <div>
                  <h3 className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-4">
                    Key takeaways
                  </h3>
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {item.takeaways.map(t => (
                      <li key={t} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <Zap className={`w-4 h-4 mt-0.5 shrink-0 ${item.accent === "primary" ? "text-primary" : "text-secondary"}`} />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
