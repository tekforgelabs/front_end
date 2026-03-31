import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const tabs = [
  {
    id: "codegen",
    label: "Code Generation",
    content: "Advanced transformer models (GPT-4o derived) optimized for low-latency code synthesis. Our engine performs real-time static analysis to ensure all generated code conforms to your project's ESLint, Prettier, and TypeScript configurations. Features include multi-file context awareness, legacy code refactoring, and automatic unit test generation.",
  },
  {
    id: "workflow",
    label: "Workflow Automation",
    content: "Orchestrate complex CI/CD pipelines through a declarative DAG engine. Support for dynamic job provisioning, granular caching strategies, and parallel execution paths. Integrate with Jira, Slack, and GitHub Actions to create end-to-end automation loops that trigger on everything from code commits to production alerts.",
  },
  {
    id: "integration",
    label: "Integration Engine",
    content: "Unified API layer with 100+ native connectors. Manage secrets securely with our built-in Vault integration. Supports bidirectional data synchronization, event-driven webhooks, and custom adapter development for proprietary legacy systems. High-throughput queuing handles millions of events per second with guaranteed delivery.",
  },
  {
    id: "deploy",
    label: "Deployment Pipeline",
    content: "Global scale deployment infrastructure supporting Kubernetes, Serverless, and Edge functions. Features automatic canary rollouts with health-check monitoring and instant rollbacks. Multi-region redundancy ensures 99.99% availability with zero-downtime traffic shifting based on real-time user latency metrics.",
  },
];

const frameworks = [
  "React", "Node.js", "Python", "Go", "AWS", "K8s", "Docker", "Terraform", "PostgreSQL", "Redis", "GraphQL", "Rust"
];

const accordionItems = [
  {
    title: "Proprietary AI Architecture",
    content: "Our inference engine runs on dedicated H100 clusters, providing sub-second token generation for complex architectural requests. We use a hybrid approach combining Retrieval-Augmented Generation (RAG) with local project indexing to ensure the highest accuracy for your specific codebase.",
  },
  {
    title: "Security & Governance",
    content: "SOC2 Type II compliant. Every bit of code generated is scanned by three different security engines (Snyk, SonarQube, and our proprietary AI scanner) to prevent SQL injection, XSS, and dependency vulnerabilities before they ever reach your staging environment.",
  },
  {
    title: "Optimization Logic",
    content: "The engine doesn't just write code; it optimizes for performance. Our 'Cost-Aware' logic suggests architectural changes that can reduce cloud infrastructure spend by up to 30%, identifying redundant compute cycles and inefficient data fetching patterns.",
  },
];

const EnginePage = () => {
  const [activeTab, setActiveTab] = useState("codegen");
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24">
        {/* Page Header */}
        <section className="py-24 bg-primary relative overflow-hidden">
          {/* Animated Background Grid */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `linear-gradient(#98DED9 1px, transparent 1px), linear-gradient(90deg, #98DED9 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }} />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-primary/50" />
          
          <div className="container mx-auto px-6 relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -30 }} 
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs font-mono font-bold tracking-[0.4em] uppercase text-accent mb-6 inline-block px-3 py-1 border border-accent/30 rounded-full bg-accent/10">System Core</span>
              <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                TekforgeLabs <br /><span className="text-accent underline-offset-8 decoration-accent/30">AI Engine V2</span>
              </h1>
              <p className="text-engine-teal/70 max-w-xl text-lg md:text-xl leading-relaxed">
                The most advanced AI-native development backbone ever built. 
                Designed for high-performance teams who demand speed, security, and precision.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Processing Flow */}
        <section className="py-28 relative">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16">
              <div>
                <span className="section-label mb-4 inline-block font-mono">Infrastructure</span>
                <h2 className="font-display text-4xl font-bold text-foreground">Data Processing Flow</h2>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest">Global Ingress: 4.2M events/sec</p>
                <div className="w-48 h-1 bg-muted mt-2 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="w-1/3 h-full bg-primary" 
                  />
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-2xl p-10 shadow-card-engine overflow-x-auto relative">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <div className="text-9xl font-bold font-display select-none">FLOW</div>
              </div>
              
              <svg viewBox="0 0 800 160" className="w-full min-w-[700px]">
                {["Ingress", "Vectorize", "Intelligence", "Synthesis", "Finalize"].map((label, i) => (
                  <motion.g key={label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                  >
                    <rect x={i * 160 + 10} y={40} width={130} height={60} rx={12}
                      className={`${i === 4 ? "fill-accent/20 stroke-primary" : "fill-primary stroke-none"}`}
                      strokeWidth={1}
                    />
                    <text x={i * 160 + 75} y={75} textAnchor="middle"
                      className={`${i === 4 ? "fill-primary" : "fill-accent"} font-display font-bold text-[12px]`}
                    >
                      {label}
                    </text>
                    {i < 4 && (
                      <g>
                        <motion.circle
                          cx={i * 160 + 150} cy={70} r={4}
                          className="fill-primary"
                          animate={{ 
                            cx: [i * 160 + 140, i * 160 + 175],
                            opacity: [0, 1, 0]
                          }}
                          transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.3 }}
                        />
                        <line
                          x1={i * 160 + 140} y1={70} x2={i * 160 + 175} y2={70}
                          className="stroke-muted-foreground/30 stroke-2"
                        />
                      </g>
                    )}
                  </motion.g>
                ))}
              </svg>
            </div>
          </div>
        </section>

        {/* Technical Modules - Expandable Content */}
        <section className="py-28 bg-muted/30 border-y border-border">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-5">
                <span className="section-label mb-4 inline-block font-mono">Capabilities</span>
                <h2 className="font-display text-4xl font-bold text-foreground mb-6 underline decoration-accent/30 decoration-4">The Engine Core</h2>
                <p className="text-muted-foreground mb-8 text-lg">
                  Every module in our ecosystem is designed to work in synergy. 
                  From the first token generated to the final deployment to production, 
                  our platform ensures deterministic outcomes for non-deterministic requests.
                </p>
                <div className="grid grid-cols-3 gap-4 border-t border-border pt-8">
                  {frameworks.map((f, i) => (
                    <motion.div 
                      key={f}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="text-[10px] font-mono font-bold text-primary bg-primary/5 border border-primary/10 rounded-md px-2 py-1 text-center uppercase"
                    >
                      {f}
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="lg:col-span-7">
                <div className="flex flex-wrap gap-3 mb-10">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-6 py-3 rounded-full font-display text-xs font-bold transition-all tracking-widest uppercase ${
                        activeTab === tab.id
                          ? "bg-primary text-white shadow-lg shadow-primary/20 scale-105"
                          : "bg-white border border-border text-muted-foreground hover:border-primary/50"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="card-engine min-h-[250px] relative overflow-hidden bg-white shadow-2xl"
                >
                  <div className="absolute top-0 right-0 p-8 text-primary/5 font-display text-6xl italic font-bold">
                    {activeTab === 'codegen' ? '01' : activeTab === 'workflow' ? '02' : activeTab === 'integration' ? '03' : '04'}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-4 capitalize">{activeTab.replace('codegen', 'Code Intelligence')}</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg relative z-10">
                    {tabs.find((t) => t.id === activeTab)?.content}
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Infrastructure with Background */}
        <section className="py-28 relative overflow-hidden">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.15 }}
            viewport={{ once: true }}
            className="absolute inset-0 z-0 pointer-events-none mix-blend-multiply"
            style={{
              backgroundImage: "url('/Engine%20Matrix%20BG.png')",
              backgroundSize: '100% 100%',
              backgroundPosition: 'center',
            }}
          />
          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
              <span className="section-label mb-4 inline-block font-mono">Performance Monitoring</span>
              <h2 className="font-display text-4xl font-bold text-foreground">Global Runtime Status</h2>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { label: "GPU Load", value: 78, color: "#161D6F", desc: "H100 Tensor Core Activity" },
                { label: "Throughput", value: 92, color: "#98DED9", desc: "Requests handled per min" },
                { label: "Success Rate", value: 99.9, color: "#C7FFD8", desc: "Zero-error deployments" },
                { label: "Response Time", value: 12, max: 100, color: "#161D6F", suffix: "ms", desc: "Edge latency avg" },
              ].map((metric) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-white/80 backdrop-blur-md border border-border p-8 rounded-2xl shadow-engine group hover:-translate-y-2 transition-transform duration-500"
                >
                  <span className="text-[10px] text-primary font-mono font-bold uppercase tracking-[0.2em]">{metric.label}</span>
                  <div className="mt-4 mb-4">
                    <span className="font-display text-4xl font-bold text-foreground tracking-tighter">
                      {metric.value}{metric.suffix || "%"}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted-foreground mb-4 uppercase font-bold tracking-widest">{metric.desc}</p>
                  <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: metric.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(metric.value / (metric.max || 100)) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "circOut" }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Deep Dive */}
        <section className="py-28 bg-primary text-white">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="section-label mb-4 inline-block text-accent font-mono border-accent">Deep Dive</span>
                <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight">Secured, Scalable, <br />Software DNA.</h2>
                <div className="space-y-4">
                  {accordionItems.map((item, i) => (
                    <div key={item.title} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-all hover:bg-white/10">
                      <button
                        onClick={() => setOpenAccordion(openAccordion === i ? null : i)}
                        className="w-full flex items-center justify-between p-6 text-left"
                      >
                        <span className="font-display font-bold text-lg">{item.title}</span>
                        <motion.span
                          animate={{ rotate: openAccordion === i ? 180 : 0 }}
                          className="text-accent"
                        >
                          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </motion.span>
                      </button>
                      <motion.div
                        initial={false}
                        animate={{ height: openAccordion === i ? "auto" : 0 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-engine-teal/70 leading-relaxed font-mono text-sm uppercase tracking-wider">
                          {item.content}
                        </p>
                      </motion.div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-accent to-primary blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />
                <div className="relative bg-black rounded-3xl p-10 border border-white/10 font-mono text-sm leading-relaxed overflow-hidden">
                  <div className="flex gap-2 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                    <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <div className="text-accent mb-2"># Initializing Tekforge AI Engine...</div>
                  <div className="text-white/60 mb-2">Analyzing local architecture patterns... [OK]</div>
                  <div className="text-white/60 mb-2">Establishing secure tunnel to cluster... [OK]</div>
                  <div className="text-white/60 mb-8">Ready for synthesis.</div>
                  <div className="text-primary-foreground font-bold">engine.generate(&#123;</div>
                  <div className="pl-4 text-accent">prompt: "Build high-performance API",</div>
                  <div className="pl-4 text-accent">security: "Enterprise-Strict",</div>
                  <div className="pl-4 text-accent">optimize: "Latency"</div>
                  <div className="text-primary-foreground font-bold">&#125;)</div>
                  <motion.div 
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="w-2 h-5 bg-accent mt-4" 
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 bg-background relative overflow-hidden">
          <div className="container mx-auto px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-8 tracking-tighter">
                Enter the <br /><span className="text-primary">Nex-Gen Dashboard</span>
              </h2>
              <p className="text-muted-foreground mb-12 max-w-xl mx-auto text-lg">
                Ready to take control of the TekforgeLabs AI Engine? 
                The most powerful automation dashboard for engineering leaders is waiting for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://app.tekforgelabs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="engine-btn text-lg py-5 px-10"
                >
                  Access Dashboard Now →
                </a>
                <Link
                  to="/docs"
                  className="px-10 py-5 rounded-full border border-border font-display font-bold text-lg hover:bg-muted transition-all"
                >
                  Read the Whitepaper
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default EnginePage;
