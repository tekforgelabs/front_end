import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "ForgeX V.1 has transformed our development workflow. Tasks that used to take days are now completed in hours.",
    name: "Michael Tran",
    role: "Head of Engineering, QuantumSoft",
    logo: "/Michael%20Tran.svg",
  },
  {
    quote: "TekforgeLabs’ automation engine streamlined our coding and deployment process, saving us countless hours and reducing errors significantly.",
    name: "Priya Rao",
    role: "CTO, CodeSphere",
    logo: "/Priya%20Rao.svg",
  },
  {
    quote: "With ForgeX V.1, we can build, integrate, and deploy software faster than ever. The AI-assisted tools are game-changing.",
    name: "Lucas Moreno",
    role: "Lead Developer, NexaTech",
    logo: "/Lucas%20Moreno.svg",
  },
];

const clientLogos = ["Vertex AI", "CloudNine", "DataPulse", "SynthOS", "NeuralStack", "CodeForge"];

const Testimonials = () => {
  return (
    <section className="py-28 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-label mb-3 inline-block font-mono tracking-widest text-primary uppercase text-[10px]">Social Proof</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            Trusted by World-Class Engineers
          </h2>
        </motion.div>

        {/* Client logo strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 md:gap-10 mb-20"
        >
          {clientLogos.map((name) => (
            <div
              key={name}
              className="px-5 py-2.5 rounded-lg border border-border bg-card text-muted-foreground font-display font-semibold text-[10px] tracking-widest uppercase hover:text-primary transition-colors cursor-default"
            >
              {name}
            </div>
          ))}
        </motion.div>

        {/* Testimonial cards — asymmetric layout */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className={`card-engine flex flex-col justify-between group h-full shadow-card hover:shadow-card-hover transition-all duration-500 border border-border/50 hover:border-primary/20 ${
                i === 1 ? "md:-mt-6 md:mb-6" : ""
              }`}
            >
              <div>
                <div className="text-primary/40 text-4xl font-serif mb-4 leading-none">“</div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 italic relative z-10">
                  {t.quote}
                </p>
              </div>
              
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-border/40">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/10 group-hover:border-primary/30 transition-colors shadow-sm bg-muted/30">
                  <img src={t.logo} alt={t.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <div>
                  <p className="font-display font-bold text-foreground text-sm tracking-tight">{t.name}</p>
                  <p className="text-muted-foreground text-[10px] font-mono tracking-wider uppercase opacity-70">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
