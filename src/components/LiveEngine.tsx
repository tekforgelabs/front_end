import { motion } from "framer-motion";

const nodes = [
  { label: "Nodes", x: 60, y: 100 },
  { label: "Code", x: 220, y: 60 },
  { label: "Automate", x: 380, y: 100 },
  { label: "Deploy", x: 540, y: 60 },
];

const LiveEngine = () => {
  return (
    <section className="py-28 bg-engine-dark relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, #98DED9 1px, transparent 0)`,
        backgroundSize: '40px 40px',
      }} />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-display font-semibold tracking-[0.2em] uppercase text-engine-teal mb-3 inline-block">
            Live System
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-engine-surface mb-4">
            Engine Architecture
          </h2>
          <p className="text-engine-teal/70 max-w-md mx-auto">
            Real-time visualization of the TekforgeLabs processing pipeline
          </p>
        </motion.div>

        {/* Pipeline visualization */}
        <div className="max-w-2xl mx-auto">
          <svg viewBox="0 0 600 180" className="w-full">
            {/* Connection lines */}
            {nodes.slice(0, -1).map((node, i) => (
              <motion.line
                key={`line-${i}`}
                x1={node.x + 40}
                y1={node.y}
                x2={nodes[i + 1].x - 40}
                y2={nodes[i + 1].y}
                stroke="#98DED9"
                strokeWidth={2}
                strokeDasharray="6 4"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.3, duration: 0.6 }}
              />
            ))}

            {/* Nodes */}
            {nodes.map((node, i) => (
              <motion.g
                key={node.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.2 }}
              >
                <rect
                  x={node.x - 40}
                  y={node.y - 20}
                  width={80}
                  height={40}
                  rx={8}
                  fill="#C7FFD8"
                  fillOpacity={0.1}
                  stroke="#C7FFD8"
                  strokeWidth={1.5}
                />
                <text
                  x={node.x}
                  y={node.y + 5}
                  textAnchor="middle"
                  fill="#C7FFD8"
                  fontSize="12"
                  fontFamily="Space Grotesk"
                  fontWeight="600"
                >
                  {node.label}
                </text>
                {/* Pulse */}
                <motion.circle
                  cx={node.x + 35}
                  cy={node.y - 15}
                  r={3}
                  fill="#C7FFD8"
                  animate={{ opacity: [1, 0.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                />
              </motion.g>
            ))}
          </svg>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
          className="text-center mt-8 text-xs font-mono text-engine-teal/50 tracking-widest"
        >
          Powered by NVIDIA SDK Architecture
        </motion.p>
      </div>
    </section>
  );
};

export default LiveEngine;
