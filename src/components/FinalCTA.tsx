import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const FinalCTA = () => {
  return (
    <section className="py-28 relative overflow-hidden bg-background">
      {/* Background Image Layer */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.45 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0 pointer-events-none mix-blend-multiply transition-opacity duration-1000"
        style={{
          backgroundImage: "url('/Build%20Faster%20Automation%20BG.png')",
          backgroundSize: '100% 100%',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="relative bg-card border border-border rounded-2xl p-12 md:p-16 text-center shadow-engine">
            {/* Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-engine-green/20 via-engine-teal/20 to-engine-green/20 rounded-2xl blur-xl -z-10" />

            <span className="section-label mb-4 inline-block">Ready?</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
              Build Faster.
              <br />
              Automate Everything.
            </h2>
            <p className="text-muted-foreground mb-10 max-w-md mx-auto">
              Join the next generation of developers building with AI-powered automation.
            </p>
            <Link to="/engine" className="engine-btn text-base">
              Launch Platform →
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
