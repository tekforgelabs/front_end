import { motion } from "framer-motion";
import { useState } from "react";

const capabilities = [
  {
    title: "AI-Assisted Development",
    desc: "Context-aware code generation powered by advanced language models. Understands your codebase, patterns, and best practices.",
    tag: "CORE",
  },
  {
    title: "Workflow Automation Engine",
    desc: "Visual pipeline builder that automates repetitive tasks, testing, and deployment workflows without manual configuration.",
    tag: "AUTOMATION",
  },
  {
    title: "System Integration",
    desc: "Plug into any stack — databases, APIs, cloud providers, and third-party services with pre-built connectors.",
    tag: "INTEGRATION",
  },
  {
    title: "Deployment Pipelines",
    desc: "Zero-config deployment to AWS, GCP, Azure, or bare metal. Rolling updates, canary releases, and instant rollbacks.",
    tag: "DEPLOY",
  },
];

const Capabilities = () => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <section id="capabilities" className="py-28 bg-muted/40 relative overflow-hidden">
      {/* Background Image Layer */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.5 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0 pointer-events-none mix-blend-multiply transition-opacity duration-1000"
        style={{
          backgroundImage: "url('/Core%20Capabilities%20BG.png')",
          backgroundSize: '100% 100%',
          backgroundPosition: 'center',
        }}
      />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-label mb-3 inline-block">Engine Modules</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Core Capabilities</h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onMouseEnter={() => setActiveIdx(i)}
              onMouseLeave={() => setActiveIdx(null)}
              className={`card-engine cursor-pointer relative overflow-hidden transition-all duration-500 border-l-4 ${
                activeIdx === i ? "translate-x-3 border-accent shadow-glow bg-accent/5" : "border-border/50"
              }`}
              style={{
                transform: activeIdx !== null && activeIdx !== i 
                  ? `translateY(${activeIdx < i ? 4 : -4}px) scale(0.98)` 
                  : undefined,
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[10px] font-display font-bold tracking-widest text-secondary bg-secondary/10 px-2 py-0.5 rounded">
                      {cap.tag}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-foreground">{cap.title}</h3>
                  </div>
                  <motion.p
                    initial={false}
                    animate={{ height: activeIdx === i ? "auto" : 0, opacity: activeIdx === i ? 1 : 0 }}
                    className="text-muted-foreground text-sm leading-relaxed overflow-hidden"
                  >
                    {cap.desc}
                  </motion.p>
                </div>
                <motion.span
                  animate={{ rotate: activeIdx === i ? 45 : 0 }}
                  className="text-secondary text-xl flex-shrink-0 mt-1"
                >
                  +
                </motion.span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
