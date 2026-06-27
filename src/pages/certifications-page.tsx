import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Award, CheckCircle2 } from "lucide-react";
import PageLayout from "@/components/portfolio/page-layout";

const certifications = [
  {
    title: "NASSCOM Digital 101",
    issuer: "NASSCOM",
    category: "Digital Literacy",
    description:
      "Foundational certification covering digital literacy and technology essentials for the modern workforce. Covers topics including internet fundamentals, digital tools, cyber safety, and the impact of technology on industry.",
    highlights: [
      "Internet & digital communication basics",
      "Cyber safety and responsible digital behaviour",
      "Introduction to digital tools and productivity software",
      "Technology's role in the modern economy",
    ],
  },
];

export default function CertificationsPage() {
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
          <span className="font-mono text-primary text-base md:text-lg">05.</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mt-1 mb-4">Certifications</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-6" />
          <p className="text-muted-foreground text-base md:text-lg max-w-xl leading-[1.8]">
            Credentials I've earned — each one a step toward building a stronger foundation.
          </p>
        </motion.div>

        {/* Cert cards */}
        <div className="flex flex-col gap-8">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
            >
              {/* Gradient border wrapper */}
              <div className="rounded-2xl p-[1px] bg-gradient-to-br from-secondary/50 via-primary/20 to-secondary/10">
                <div className="rounded-2xl bg-card p-8 md:p-10">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center shrink-0">
                      <Award className="w-7 h-7 text-secondary" />
                    </div>
                    <div>
                      <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">
                        {cert.category}
                      </div>
                      <div className="text-secondary font-semibold">{cert.issuer}</div>
                    </div>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-extrabold mb-4 text-foreground">
                    {cert.title}
                  </h2>

                  <p className="text-muted-foreground leading-[1.8] mb-8 max-w-2xl">
                    {cert.description}
                  </p>

                  <div>
                    <h3 className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-4">
                      What it covers
                    </h3>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {cert.highlights.map(h => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Placeholder for future certs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="mt-10 p-6 rounded-2xl border border-dashed border-border/60 text-center"
        >
          <p className="text-muted-foreground text-sm font-mono">
            More certifications in progress — this section will grow.
          </p>
        </motion.div>
      </div>
    </PageLayout>
  );
}
