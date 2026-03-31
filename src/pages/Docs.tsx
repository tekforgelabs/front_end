import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Book, ChevronRight, Search, Zap, Code, Terminal, Globe, Shield, Cpu, Layers, Workflow, Rocket, ShieldCheck, RefreshCw, Database, Key, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState, useEffect, useRef } from "react";
import { MotionWrapper, StaggeredGroup } from "@/components/MotionWrapper";

const sidebarLinks = [
  { 
    group: "Getting Started", 
    items: [
      { label: "Quick Start", id: "quick-start" },
      { label: "Installation", id: "installation" },
      { label: "Core Concepts", id: "core-concepts" }
    ] 
  },
  { 
    group: "AI Engine", 
    items: [
      { label: "Code Generation", id: "code-generation" },
      { label: "Model Context", id: "model-context" },
      { label: "Fine-tuning", id: "fine-tuning" }
    ] 
  },
  { 
    group: "Automation", 
    items: [
      { label: "Visual Pipelines", id: "visual-pipelines" },
      { label: "Action Registry", id: "action-registry" },
      { label: "Workflows", id: "workflows" }
    ] 
  },
  { 
    group: "Deployment", 
    items: [
      { label: "Multi-cloud", id: "multi-cloud" },
      { label: "Zero-downtime", id: "zero-downtime" },
      { label: "Rollbacks", id: "rollbacks" }
    ] 
  },
];

const Docs = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [expandedGroups, setExpandedGroups] = useState<string[]>(sidebarLinks.map(g => g.group));
  const [recentlyViewed, setRecentlyViewed] = useState<{label: string, id: string}[]>([]);

  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observer.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });

    const sections = document.querySelectorAll("section[id]");
    sections.forEach(section => observer.current?.observe(section));

    return () => observer.current?.disconnect();
  }, []);

  const toggleGroup = (group: string) => {
    setExpandedGroups(prev => 
      prev.includes(group) ? prev.filter(g => g !== group) : [...prev, group]
    );
  };

  const filteredLinks = sidebarLinks.map(group => ({
    ...group,
    items: group.items.filter(item => 
      item.label.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(group => group.items.length > 0);

  const handleLinkClick = (item: {label: string, id: string}) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(i => i.id !== item.id);
      return [item, ...filtered].slice(0, 3);
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-16 lg:flex container mx-auto px-6">
        {/* Sidebar */}
        <aside className="hidden lg:block w-72 pt-12 pb-20 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r border-border/50 pr-6 custom-scrollbar">
          <div className="relative mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Filter documentation..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-muted/30 border border-border rounded-lg pl-9 pr-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-300"
            />
          </div>

          {recentlyViewed.length > 0 && (
             <div className="mb-8 p-4 bg-primary/5 rounded-xl border border-primary/10">
                <h5 className="font-display font-bold text-[10px] uppercase tracking-[0.2em] text-primary mb-3 flex items-center gap-2">
                  <Star className="w-3 h-3 fill-primary" /> Recently Viewed
                </h5>
                <ul className="space-y-2">
                  {recentlyViewed.map(item => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="text-xs text-muted-foreground hover:text-primary transition-colors">{item.label}</a>
                    </li>
                  ))}
                </ul>
             </div>
          )}
          
          <nav className="space-y-6">
            {filteredLinks.map((group) => (
              <div key={group.group}>
                <button 
                  onClick={() => toggleGroup(group.group)}
                  className="w-full flex items-center justify-between font-display font-bold text-[10px] uppercase tracking-[0.2em] text-primary mb-4 hover:opacity-70 transition-opacity"
                >
                  {group.group}
                  <ChevronRight className={`w-3 h-3 transition-transform duration-300 ${expandedGroups.includes(group.group) ? 'rotate-90' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {expandedGroups.includes(group.group) && (
                    <motion.ul 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="space-y-3 overflow-hidden"
                    >
                      {group.items.map((item) => (
                        <li key={item.id}>
                          <a 
                            href={`#${item.id}`} 
                            onClick={() => handleLinkClick(item)}
                            className={`text-sm transition-all duration-300 flex items-center justify-between group ${activeSection === item.id ? 'text-primary font-bold pl-2 border-l-2 border-primary' : 'text-muted-foreground hover:text-primary'}`}
                          >
                            {item.label}
                            <ChevronRight className={`w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity ${activeSection === item.id ? 'opacity-100' : ''}`} />
                          </a>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:pl-16 pt-12 pb-28 min-w-0">
          <div className="max-w-4xl">
            {/* Getting Started */}
            <MotionWrapper direction="up">
              <section id="quick-start" className="mb-24 scroll-mt-24">
                <div className="flex items-center gap-2 text-primary mb-6">
                  <Book className="w-5 h-5" />
                  <span className="font-mono text-xs font-bold tracking-widest uppercase">Getting Started</span>
                </div>
                <h1 className="font-display text-4xl md:text-6xl font-black mb-6 tracking-tighter">
                  Quick Start <span className="text-shimmer">Guide</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed mb-10">
                  Welcome to Tekforge Labs. This guide will help you get up and running with the AI Automation Engine in less than 5 minutes.
                </p>
                
                <StaggeredGroup className="grid md:grid-cols-2 gap-6 mb-12">
                  <div className="card-engine group p-8 bg-card border rounded-2xl hover:shadow-xl transition-all duration-500">
                    <Zap className="w-8 h-8 text-accent mb-4 group-hover:rotate-12 transition-transform duration-500" />
                    <h3 className="font-display font-bold text-xl mb-2">Introduction</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">Understanding the core Tekforge architecture and processing logic for high-performance builds.</p>
                  </div>
                  <div className="card-engine group p-8 bg-card border rounded-2xl hover:shadow-xl transition-all duration-500">
                    <Terminal className="w-8 h-8 text-primary mb-4 group-hover:translate-x-1 transition-transform duration-500" />
                    <h3 className="font-display font-bold text-xl mb-2">CLI Setup</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">Managing your entire infrastructure directly from the command line with zero overhead.</p>
                  </div>
                </StaggeredGroup>
              </section>
            </MotionWrapper>

            <MotionWrapper direction="up" delay={0.2}>
              <section id="installation" className="mb-24 scroll-mt-24 prose prose-slate max-w-none prose-h2:font-display prose-h2:text-3xl prose-h2:font-bold prose-h2:tracking-tight prose-h2:mb-6 prose-p:text-muted-foreground prose-p:leading-relaxed">
                <h2 className="text-foreground border-b pb-4 border-border/50">Installation</h2>
                <p>Install the Tekforge CLI globally to start building and deploying with AI-assisted workflows.</p>
                <div className="bg-primary p-8 rounded-2xl font-mono text-sm text-secondary mb-8 shadow-2xl relative overflow-hidden group border border-white/10">
                   <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <Code className="w-24 h-24" />
                   </div>
                   <p className="opacity-50 text-[10px] mb-4 uppercase tracking-[0.2em] text-primary-foreground font-bold">Standard Distribution</p>
                   <code className="text-white text-lg block animate-in fade-in slide-in-from-left-4 duration-1000">curl -fsSL https://get.tekforgelabs.com | sh</code>
                </div>
              </section>
            </MotionWrapper>

            <MotionWrapper direction="up">
              <section id="core-concepts" className="mb-24 scroll-mt-24">
                 <h2 className="font-display text-3xl font-bold tracking-tight mb-8">Core Concepts</h2>
                 <StaggeredGroup className="grid md:grid-cols-3 gap-6">
                   {[
                     { title: "Context", icon: Cpu, desc: "AI models trained on your local codebase patterns." },
                     { title: "Modularity", icon: Layers, desc: "Plug-and-play modules for every engineering stack." },
                     { title: "Flow", icon: Workflow, desc: "Visual automation that feels like coding." },
                   ].map((c) => (
                     <div key={c.title} className="p-8 bg-card border border-border rounded-2xl hover:shadow-lg transition-all duration-300 group">
                       <c.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                       <h4 className="font-display font-bold text-lg text-foreground mb-2">{c.title}</h4>
                       <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                     </div>
                   ))}
                 </StaggeredGroup>
              </section>
            </MotionWrapper>

            {/* AI Engine */}
            <MotionWrapper direction="up">
              <section id="code-generation" className="mb-24 scroll-mt-24 border-t pt-24 border-border/30">
                <div className="flex items-center gap-2 text-primary mb-4">
                  <Cpu className="w-4 h-4" />
                  <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase">AI Engine</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-black mb-6 tracking-tight">Code Generation</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Our proprietary LLM fine-tuned for high-precision code output based on your specific project requirements.
                </p>
                <div className="p-8 bg-muted/30 border border-border rounded-2xl font-mono text-sm text-foreground/80 hover:bg-muted/40 transition-colors">
                  <p className="mb-3 text-primary/50">// Example generation request</p>
                  <p className="animate-pulse">tekforge generate --component "AuthModal" --with "SocialLogin"</p>
                </div>
              </section>
            </MotionWrapper>

            <MotionWrapper direction="up">
              <section id="model-context" className="mb-24 scroll-mt-24">
                <h2 className="font-display text-3xl font-bold tracking-tight mb-6">Model Context</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Understand how the engine analyzes your directory structure and file contents to provide hyper-relevant suggestions.
                </p>
              </section>
            </MotionWrapper>

            <MotionWrapper direction="up">
              <section id="fine-tuning" className="mb-24 scroll-mt-24 border-b pb-16 border-border/30">
                <h2 className="font-display text-3xl font-bold tracking-tight mb-6">Model Fine-tuning</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Customize the AI engine for your organization's specific coding standards and sensitive architectural patterns.
                </p>
                <div className="bg-primary/5 border border-primary/20 p-8 rounded-2xl mt-8">
                   <p className="text-sm font-mono text-primary font-bold mb-4 tracking-widest uppercase">Training Protocol</p>
                   <ul className="space-y-4 text-sm text-muted-foreground">
                      <li className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Upload anonymized code samples
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Define style constraints (e.g., Tab size, Export patterns)
                      </li>
                      <li className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Execute training pipeline on isolated GPU cluster
                      </li>
                   </ul>
                </div>
              </section>
            </MotionWrapper>

            {/* Automation */}
            <MotionWrapper direction="up">
              <section id="visual-pipelines" className="mb-24 scroll-mt-24 pt-8">
                <div className="flex items-center gap-2 text-primary mb-4">
                  <Workflow className="w-4 h-4" />
                  <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase">Automation</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-black mb-6 tracking-tight">Visual Pipelines</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Drag-and-drop complexity into clarity. Build CI/CD, data processing, and event-driven architectures visually.
                </p>
              </section>
            </MotionWrapper>

            <MotionWrapper direction="up">
              <section id="action-registry" className="mb-24 scroll-mt-24">
                <h2 className="font-display text-3xl font-bold tracking-tight mb-6 flex items-center gap-4">
                   Action Registry 
                   <span className="text-[10px] bg-accent/20 text-accent px-3 py-1.5 rounded-full font-bold">200+ NODES</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  The Tekforge Action Registry is a curated library of pre-built automation nodes for popular services like AWS, Stripe, GitHub, and SendGrid.
                </p>
                <StaggeredGroup className="grid grid-cols-2 md:grid-cols-4 gap-4">
                   {["AWS S3", "Stripe API", "Auth0", "Discord Webhook", "Supabase", "Redis Cache", "Gemini AI", "SendGrid"].map(act => (
                     <div key={act} className="text-center p-4 border border-border rounded-xl text-xs font-mono bg-muted/10 hover:bg-primary/5 hover:border-primary/30 transition-all duration-300 cursor-default">
                       {act}
                     </div>
                   ))}
                </StaggeredGroup>
              </section>
            </MotionWrapper>

            <MotionWrapper direction="up">
              <section id="workflows" className="mb-24 scroll-mt-24 border-b pb-16 border-border/30">
                <h2 className="font-display text-3xl font-bold tracking-tight mb-6">Complex Workflows</h2>
                <p className="text-muted-foreground leading-relaxed mb-10">
                  Handle conditional logic, parallel execution, and error recovery at scale.
                </p>
              </section>
            </MotionWrapper>

            {/* Deployment */}
            <MotionWrapper direction="up">
              <section id="multi-cloud" className="mb-24 scroll-mt-24 pt-8">
                <div className="flex items-center gap-2 text-primary mb-4">
                  <Rocket className="w-4 h-4" />
                  <span className="font-mono text-[10px] font-bold tracking-[0.2em] uppercase">Deployment</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-black mb-6 tracking-tight">Multi-cloud Sync</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Deploy to AWS, GCP, Azure, or bare metal using unified infrastructure-as-code patterns.
                </p>
              </section>
            </MotionWrapper>

            <MotionWrapper direction="up">
              <section id="zero-downtime" className="mb-24 scroll-mt-24">
                 <h2 className="font-display text-3xl font-bold tracking-tight mb-6 flex items-center gap-4">
                   <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                     <ShieldCheck className="w-6 h-6 text-accent" />
                   </div>
                   Zero-downtime Deployments
                 </h2>
                 <p className="text-muted-foreground leading-relaxed mb-8">
                   Automatic blue-green deployment strategies ensure your users never experience an outage during system updates.
                 </p>
              </section>
            </MotionWrapper>

            <MotionWrapper direction="up">
              <section id="rollbacks" className="mb-24 scroll-mt-24">
                 <h2 className="font-display text-3xl font-bold tracking-tight mb-6 flex items-center gap-4">
                   <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                     <RefreshCw className="w-6 h-6 text-primary" />
                   </div>
                   Instant Rollbacks
                 </h2>
                 <p className="text-muted-foreground leading-relaxed mb-8">
                   One-click restoration of any previous build state in under 500ms. All environment variables and database migrations are synchronized.
                 </p>
              </section>
            </MotionWrapper>
          </div>
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default Docs;
