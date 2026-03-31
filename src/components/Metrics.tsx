import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const AnimatedNumber = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1500;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const CircularGauge = ({ value, max, label, suffix, color }: { value: number; max: number; label: string; suffix: string; color: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const progress = (value / max) * circumference;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="flex flex-col items-center"
    >
      <div className="relative w-40 h-40">
        <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90">
          <circle cx="70" cy="70" r={radius} fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
          <motion.circle
            cx="70"
            cy="70"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset: circumference - progress } : {}}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-2xl font-bold text-foreground">
            <AnimatedNumber target={value} suffix={suffix} />
          </span>
        </div>
      </div>
      <span className="mt-4 font-display text-sm font-medium text-muted-foreground">{label}</span>
    </motion.div>
  );
};

const metrics = [
  { value: 10, max: 15, label: "Build Speed", suffix: "x", color: "#161D6F" },
  { value: 94, max: 100, label: "Automation Coverage", suffix: "%", color: "#98DED9" },
  { value: 99, max: 100, label: "Uptime", suffix: "%", color: "#C7FFD8" },
];

const Metrics = () => {
  return (
    <section id="metrics" className="py-28 bg-muted/40 relative overflow-hidden">
      {/* Background Image Layer */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.45 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 z-0 pointer-events-none mix-blend-multiply transition-opacity duration-1000"
        style={{
          backgroundImage: "url('/Engine%20Matrix%20BG.png')",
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
          <span className="section-label mb-3 inline-block">Performance</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Engine Metrics</h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-16">
          {metrics.map((m) => (
            <CircularGauge key={m.label} {...m} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metrics;
