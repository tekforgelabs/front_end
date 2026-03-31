import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  { num: "01", title: "Define Project", desc: "Outline your project requirements and architecture in natural language.", icon: "/Define%20Project.svg" },
  { num: "02", title: "AI Generates Code", desc: "Our engine translates specs into production-ready code with best practices.", icon: "/AI%20generates%20Code.svg" },
  { num: "03", title: "Automate Workflow", desc: "CI/CD pipelines, testing, and integrations are configured automatically.", icon: "/Automate%20workflow.svg" },
  { num: "04", title: "Deploy Instantly", desc: "One-click deployment to any infrastructure with zero-downtime rollouts.", icon: "/Deploy%20Instantly.svg" },
];

const HowItWorks = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const opacityGradient = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section id="how-it-works" ref={containerRef} className="py-28 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left label */}
          <div className="lg:col-span-4">
            <motion.div
              style={{ y: titleY, opacity: opacityGradient }}
              className="lg:sticky lg:top-40"
            >
              <span className="section-label mb-3 inline-block">Process</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
                Development Automation Flow
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Four steps from idea to deployed product. Our pipeline handles the complexity.
              </p>
            </motion.div>
          </div>

          {/* Right timeline */}
          <div className="lg:col-span-8 relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

            <div className="space-y-12">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative pl-16 py-1"
                >
                  {/* Node */}
                  <div className="absolute left-0 top-3 w-12 h-12 rounded-full bg-accent border-2 border-secondary flex items-center justify-center overflow-hidden shadow-glow">
                    {step.icon.endsWith('.svg') ? (
                      <img src={step.icon} alt={step.title} className="w-full h-full object-contain p-2.5" />
                    ) : (
                      <span className="text-2xl">{step.icon}</span>
                    )}
                  </div>

                  <div className="card-engine">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-display text-xs font-bold text-secondary tracking-widest">{step.num}</span>
                      <h3 className="font-display text-xl font-semibold text-foreground">{step.title}</h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
