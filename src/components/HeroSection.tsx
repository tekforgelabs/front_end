import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const PipelineNode = ({ label, x, y, delay }: { label: string; x: number; y: number; delay: number }) => (
  <motion.g
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay, duration: 0.5, ease: "easeOut" }}
  >
    <rect x={x - 50} y={y - 18} width={100} height={36} rx={8} fill="#161D6F" opacity={0.9} />
    <text x={x} y={y + 4} textAnchor="middle" fill="#C7FFD8" fontSize="11" fontFamily="Space Grotesk" fontWeight="500">
      {label}
    </text>
    <motion.circle
      cx={x + 45}
      cy={y}
      r={4}
      fill="#C7FFD8"
      animate={{ opacity: [1, 0.3, 1] }}
      transition={{ duration: 2, repeat: Infinity, delay: delay + 0.5 }}
    />
  </motion.g>
);

const AnimatedPipeline = () => (
  <svg viewBox="0 0 400 350" className="w-full h-full">
    {/* Connection lines */}
    <motion.path
      d="M200 55 L120 120"
      stroke="#98DED9"
      strokeWidth={2}
      fill="none"
      strokeDasharray="6 4"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 0.3, duration: 0.8 }}
    />
    <motion.path
      d="M200 55 L280 120"
      stroke="#98DED9"
      strokeWidth={2}
      fill="none"
      strokeDasharray="6 4"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 0.5, duration: 0.8 }}
    />
    <motion.path
      d="M120 138 L200 205"
      stroke="#98DED9"
      strokeWidth={2}
      fill="none"
      strokeDasharray="6 4"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 0.8, duration: 0.8 }}
    />
    <motion.path
      d="M280 138 L200 205"
      stroke="#98DED9"
      strokeWidth={2}
      fill="none"
      strokeDasharray="6 4"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 1.0, duration: 0.8 }}
    />
    <motion.path
      d="M200 223 L200 280"
      stroke="#C7FFD8"
      strokeWidth={2}
      fill="none"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ delay: 1.3, duration: 0.5 }}
    />

    <PipelineNode label="Input" x={200} y={40} delay={0} />
    <PipelineNode label="AI Process" x={120} y={120} delay={0.3} />
    <PipelineNode label="Automate" x={280} y={120} delay={0.5} />
    <PipelineNode label="Build" x={200} y={205} delay={0.8} />
    <PipelineNode label="Deploy ✓" x={200} y={295} delay={1.2} />

    {/* Floating particles */}
    {[0, 1, 2, 3, 4].map((i) => (
      <motion.circle
        key={i}
        cx={100 + i * 60}
        cy={340}
        r={2}
        fill="#98DED9"
        animate={{ y: [-10, 10, -10], opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
      />
    ))}
  </svg>
);

const FloatingParticles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 4,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-accent"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-background">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(235, 67%, 26%) 1px, transparent 1px), linear-gradient(90deg, hsl(235, 67%, 26%) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      {/* Radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, hsl(176, 50%, 73%, 0.4), transparent 70%)' }}
      />

      {/* Floating particles */}
      <FloatingParticles />

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left */}
          <div className="lg:col-span-7 relative">
            {/* Decorative background blur */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <span className="section-label mb-6 inline-block bg-primary/5 px-4 py-2 rounded-full border border-primary/10">
                Development Automation Platform
              </span>
              <h1 className="font-display text-5xl md:text-6xl lg:text-8xl font-bold leading-[0.95] text-foreground mb-8 tracking-tighter">
                The Complete <br />
                Development 
                <br />
                <span className="text-shimmer">Automation</span>
                <br />
                <span className="text-foreground/90">Engine</span>
              </h1>
              <p className="text-xl text-muted-foreground/80 max-w-lg mb-12 leading-relaxed font-light">
                Engineering automation powered by <span className="text-foreground font-medium underline decoration-primary/30 underline-offset-4">intelligent</span> development systems.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/engine" className="engine-btn">
                  Enter the Engine →
                </Link>
                <a href="#how-it-works" className="engine-btn-outline">
                  See Automation Flow
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right - Pipeline */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-accent/30 rounded-2xl blur-2xl" />
              <div className="relative bg-card border border-border rounded-2xl p-6 shadow-card-engine">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 rounded-full bg-engine-green" />
                  <span className="text-xs font-display text-muted-foreground">system_pipeline.flow</span>
                </div>
                <AnimatedPipeline />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
