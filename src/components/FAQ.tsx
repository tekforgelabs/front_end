import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is ForgeX V.1?",
    a: "ForgeX V.1 is an AI-assisted development and automation platform designed to streamline software engineering, workflow automation, and deployment.",
  },
  {
    q: "How does AI-assisted development work?",
    a: "Our platform uses intelligent algorithms to generate code, automate repetitive tasks, and optimize workflows, reducing development time and effort.",
  },
  {
    q: "Which systems and tools can ForgeX integrate with?",
    a: "ForgeX V.1 supports integration with popular DevOps tools, cloud platforms, and enterprise applications to automate end-to-end workflows.",
  },
  {
    q: "Can ForgeX handle deployment automation?",
    a: "Yes. ForgeX automates the deployment process, including continuous integration (CI/CD), system updates, and pipeline management.",
  },
  {
    q: "What pricing plans are available?",
    a: "ForgeX offers SaaS subscriptions, usage-based pricing for automation pipelines, and custom enterprise packages to suit different business needs.",
  },
  {
    q: "Is my code and data secure?",
    a: "Absolutely. ForgeX implements robust security protocols, data encryption, and compliance standards to keep your projects safe and private.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-28 bg-muted/40 relative overflow-hidden">
      {/* Background Image Layer */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.35 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-[1] pointer-events-none mix-blend-multiply transition-opacity duration-1000"
        style={{
          backgroundImage: "url('/about_bg.png')",
          backgroundSize: '100% 100%',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-background via-transparent to-background pointer-events-none opacity-60" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-label mb-3 inline-block">Explore</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Learn More About ForgeX V.1
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="card-engine border border-border rounded-xl px-6 data-[state=open]:border-secondary"
              >
                <AccordionTrigger className="font-display font-semibold text-foreground text-left hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
