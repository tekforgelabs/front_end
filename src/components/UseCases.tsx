import { motion } from "framer-motion";

const cases = [
  { title: "Startups", desc: "Ship MVPs in days, not months. Iterate at the speed of thought.", icon: "/Startups.svg" },
  { title: "Dev Teams", desc: "Accelerate sprints with AI pair programming and automated testing.", icon: "/Dev%20Teams.svg" },
  { title: "Enterprises", desc: "Scale infrastructure automation across global deployments.", icon: "/Enterprises.svg" },
  { title: "Automation Engineers", desc: "Build complex pipelines with drag-and-drop simplicity.", icon: "/Automation%20Engineers.svg" },
];

const UseCases = () => {
  return (
    <section id="use-cases" className="py-28 relative overflow-hidden bg-background">
      {/* Background Image Layer */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.45 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0 pointer-events-none mix-blend-multiply transition-opacity duration-1000"
        style={{
          backgroundImage: "url('/Use%20Case%20Matrix%20BG.png')",
          backgroundSize: '100% 100%',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-label mb-3 inline-block">Who It's For</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Use Case Matrix</h2>
        </motion.div>

        {/* Diagonal-inspired staggered grid */}
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {cases.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className={`card-engine group ${i % 2 === 1 ? "md:mt-8" : ""}`}
            >
              <div className="w-12 h-12 mb-6 flex items-center justify-center rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors duration-500">
                {c.icon.endsWith('.svg') ? (
                  <img src={c.icon} alt={c.title} className="w-8 h-8 object-contain transition-transform duration-500 group-hover:scale-110" />
                ) : (
                  <span className="text-3xl">{c.icon}</span>
                )}
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">{c.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
