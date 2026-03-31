import { motion } from "framer-motion";

const AboutUs = () => {
  return (
    <section id="about" className="py-28 bg-background relative overflow-hidden">
      {/* Background Image Layer */}
      <motion.div 
        initial={{ opacity: 0, scale: 1.1 }}
        whileInView={{ opacity: 0.4, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-[1] pointer-events-none mix-blend-multiply transition-opacity duration-1000"
        style={{
          backgroundImage: "url('/about_bg.png')",
          backgroundSize: '100% 100%',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label mb-4 inline-block text-primary uppercase tracking-widest text-xs font-bold font-mono">Our Story</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Empowering Software <br />
              <span className="text-primary italic">Through Intelligence</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Tekforge Labs transforms the software development lifecycle with AI-assisted engineering and intelligent automation. Our platform helps developers and teams build, scale, and deploy software faster while reducing repetitive tasks.
            </p>
            <p className="text-md text-muted-foreground/80 mb-10 leading-relaxed">
              We bridge complex engineering and seamless automation, enabling organizations to deliver high-quality digital products efficiently and with confidence.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="p-4 bg-muted/30 rounded-xl border border-border/50">
                <p className="text-xs font-mono text-primary uppercase mb-1">Founded</p>
                <p className="text-lg font-display font-bold text-foreground">March 2023</p>
              </div>
              <div className="p-4 bg-muted/30 rounded-xl border border-border/50">
                <p className="text-xs font-mono text-primary uppercase mb-1">Location</p>
                <p className="text-lg font-display font-bold text-foreground">San Francisco, CA</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-primary/10 rounded-2xl blur-2xl" />
            <div className="relative bg-card border border-border rounded-2xl p-8 shadow-card-engine overflow-hidden">
              <div className="flex items-center gap-4 mb-8">
                <div>
                  <h3 className="font-display font-bold text-xl text-foreground">Tekforge Labs, Inc.</h3>
                  <p className="text-sm text-muted-foreground font-mono">SF Innovation Hub</p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 hover:bg-muted/50 rounded-lg transition-colors border border-transparent hover:border-border group">
                  <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center p-2">
                    <img src="/Advance%20AI%20Engine.svg" alt="Advanced AI Engine" className="w-full h-full object-contain transition-transform group-hover:scale-110" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-foreground">Advanced AI Engine</h4>
                    <p className="text-sm text-muted-foreground">State-of-the-art automation for modern software teams.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 hover:bg-muted/50 rounded-lg transition-colors border border-transparent hover:border-border group">
                  <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center p-2">
                    <img src="/Reliable%20platform.svg" alt="Reliable Platform" className="w-full h-full object-contain transition-transform group-hover:scale-110" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-foreground">Reliable Platform</h4>
                    <p className="text-sm text-muted-foreground">Secured and trusted infrastructure by top engineering firms.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
