import { motion } from "framer-motion";
import { Award } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      title: "NASSCOM Digital 101",
      issuer: "NASSCOM",
      description: "Foundational certification covering digital literacy and technology essentials for the modern workforce.",
    },
  ];

  return (
    <section className="w-full py-24 md:py-32 relative" id="certifications">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-primary font-mono text-xl md:text-2xl mr-2">05.</span> Certifications
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="flex justify-center">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-secondary/50 flex flex-col max-w-md w-full transition-all shadow-sm hover:shadow-[0_10px_30px_-10px_rgba(124,58,237,0.2)]"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center border border-secondary/20">
                  <Award className="w-7 h-7 text-secondary" />
                </div>
                <div>
                  <div className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-1">Certification</div>
                  <div className="text-secondary font-semibold">{cert.issuer}</div>
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-3 group-hover:text-secondary transition-colors">
                {cert.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                {cert.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
