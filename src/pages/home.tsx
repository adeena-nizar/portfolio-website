import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Award, Zap } from "lucide-react";
import PageLayout from "@/components/portfolio/page-layout";
import Hero from "@/components/portfolio/hero";
import About from "@/components/portfolio/about";
import CurrentlyLearning from "@/components/portfolio/currently-learning";
import Education from "@/components/portfolio/education";
import Contact from "@/components/portfolio/contact";

const teasers = [
  {
    href: "/skills",
    icon: Code2,
    label: "Technical Skills",
    number: "02",
    summary: "C Programming, SQL, Data Structures, DBMS, Operating Systems, HTML",
    accent: "primary" as const,
  },
  {
    href: "/certifications",
    icon: Award,
    label: "Certifications",
    number: "05",
    summary: "NASSCOM Digital 101 — foundational digital literacy certification.",
    accent: "secondary" as const,
  },
  {
    href: "/workshops",
    icon: Zap,
    label: "Workshops & Events",
    number: "06",
    summary: "Cybersecurity Workshop · Editing Workshop · Ideathon",
    accent: "primary" as const,
  },
];

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      <About />
      <CurrentlyLearning />

      {/* Teaser cards — Skills, Certifications, Workshops */}
      <section className="w-full py-28 md:py-36 relative" id="explore">
        <div className="container mx-auto px-5 sm:px-8 md:px-12 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col gap-4 mb-14"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold">
              <span className="text-primary font-mono text-xl md:text-2xl mr-2">Explore.</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
            <p className="text-muted-foreground text-base md:text-lg max-w-xl mt-1">
              Dive deeper into my skills, certifications, and events on their dedicated pages.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-5 md:gap-6">
            {teasers.map((t, i) => (
              <motion.div
                key={t.href}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <Link href={t.href}>
                  <div className={`group relative h-full cursor-pointer rounded-2xl p-[1px] transition-all
                    ${t.accent === "primary"
                      ? "bg-gradient-to-br from-primary/40 via-transparent to-primary/10 hover:from-primary/70"
                      : "bg-gradient-to-br from-secondary/40 via-transparent to-secondary/10 hover:from-secondary/70"
                    }`}
                  >
                    <div className="h-full rounded-2xl bg-card p-6 flex flex-col gap-4">
                      <div className="flex items-center justify-between">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center border
                          ${t.accent === "primary"
                            ? "bg-primary/10 border-primary/20 text-primary"
                            : "bg-secondary/10 border-secondary/20 text-secondary"
                          }`}
                        >
                          <t.icon className="w-5 h-5" />
                        </div>
                        <span className="font-mono text-xs text-muted-foreground">{t.number}.</span>
                      </div>

                      <div>
                        <h3 className={`text-lg font-bold mb-2 transition-colors
                          ${t.accent === "primary" ? "group-hover:text-primary" : "group-hover:text-secondary"}`}>
                          {t.label}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                          {t.summary}
                        </p>
                      </div>

                      <div className={`mt-auto flex items-center gap-1.5 text-xs font-mono font-semibold transition-colors
                        ${t.accent === "primary" ? "text-primary" : "text-secondary"}`}>
                        View details
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Education />
      <Contact />
    </PageLayout>
  );
}
