import { motion } from "framer-motion";
import { Activity, Cog, Zap, Radio } from "lucide-react";

const statuses = [
  { label: "AI ENGINE ACTIVE", Icon: Activity },
  { label: "AUTOMATION PIPELINES", Icon: Cog },
  { label: "DEPLOYMENT READY", Icon: Zap },
  { label: "LATENCY: 12MS", Icon: Radio },
];

const StatusBar = () => {
  return (
    <section className="relative bg-primary overflow-hidden border-y border-white/5">
      <div className="container mx-auto px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-8 overflow-x-auto no-scrollbar py-1">
          {statuses.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-3 whitespace-nowrap group cursor-default relative"
            >
              <div className="relative flex items-center justify-center">
                 <s.Icon className="w-4 h-4 text-secondary group-hover:scale-125 transition-transform duration-500" />
                 <span className="absolute w-2 h-2 bg-secondary rounded-full blur-[4px] animate-ping opacity-60" />
                 <span className="absolute w-1.5 h-1.5 bg-secondary rounded-full border border-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-[9px] md:text-[10px] font-mono font-bold text-secondary/90 tracking-[0.2em] group-hover:text-white transition-colors">
                  {s.label}
                </span>
                <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest animate-pulse">Operational</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatusBar;
