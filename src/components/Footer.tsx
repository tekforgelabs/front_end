import { Link } from "react-router-dom";
import { Youtube, Instagram, Linkedin, Twitter, Facebook, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";

const Footer = () => {
  const [state, handleSubmit] = useForm("mvzvowvz");

  return (
    <footer className="bg-primary py-20 text-primary-foreground border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-8">
              <img src="/Logo.png" alt="ForgeX V.1 Logo" className="h-20 w-auto brightness-0 invert" />
            </div>
            <p className="text-sm text-primary-foreground/60 max-w-xs mb-8 leading-relaxed">
              Smarter software development starts here: AI-assisted engineering, automated workflows, and seamless deployment in one platform.
            </p>
            <div className="space-y-3 text-xs text-primary-foreground/50 font-mono">
              <p className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                <span className="w-1 h-1 bg-accent rounded-full"></span>
                95 Minna Street, San Francisco, CA
              </p>
              <p className="flex items-center gap-2 hover:text-white transition-colors cursor-default">
                <span className="w-1 h-1 bg-accent rounded-full"></span>
                connect@tekforgelabs.com
              </p>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-bold mb-6 uppercase tracking-widest text-[10px] text-accent">Platform</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/60">
              <li><a href="/#capabilities" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-0 h-[1px] bg-accent group-hover:w-2 transition-all"></span>Capabilities</a></li>
              <li><a href="/#how-it-works" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-0 h-[1px] bg-accent group-hover:w-2 transition-all"></span>Automation Flow</a></li>
              <li><a href="/#use-cases" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-0 h-[1px] bg-accent group-hover:w-2 transition-all"></span>Use Cases</a></li>
              <li><Link to="/docs" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-0 h-[1px] bg-accent group-hover:w-2 transition-all"></span>Documentation</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-bold mb-6 uppercase tracking-widest text-[10px] text-accent">Company</h4>
            <ul className="space-y-4 text-sm text-primary-foreground/60">
              <li><a href="/#about" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-0 h-[1px] bg-accent group-hover:w-2 transition-all"></span>About Story</a></li>
              <li><a href="/#contact" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-0 h-[1px] bg-accent group-hover:w-2 transition-all"></span>Get in Touch</a></li>
              <li><Link to="/legal" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-0 h-[1px] bg-accent group-hover:w-2 transition-all"></span>Legal Terms</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors flex items-center gap-2 group"><span className="w-0 h-[1px] bg-accent group-hover:w-2 transition-all"></span>Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-display font-bold mb-6 uppercase tracking-widest text-[10px] text-accent">Intelligence Report</h4>
            <p className="text-sm text-primary-foreground/60 mb-6 leading-relaxed">
              Get weekly insights on development automation and visual engineering breakthroughs.
            </p>
            
            {state.succeeded ? (
              <div className="flex items-center gap-3 p-4 bg-white/10 rounded-xl border border-white/10">
                <CheckCircle2 className="w-5 h-5 text-accent" />
                <span className="text-sm font-medium">Successfully enrolled.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative group">
                <input
                  id="newsletter-email"
                  type="email" 
                  name="email"
                  required
                  placeholder="Enter your email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all pr-12 group-hover:bg-white/10"
                />
                <button 
                  type="submit" 
                  disabled={state.submitting}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-lg bg-accent text-primary transition-all hover:scale-110 active:scale-95 disabled:opacity-50"
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
                <input type="hidden" name="subject" value="Newsletter Subscription Request" />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="text-[10px] text-accent/80 mt-2 ml-1" />
              </form>
            )}
            
            <p className="text-[10px] text-primary-foreground/30 mt-4 font-mono uppercase tracking-[0.1em]">
              Encrypted Transmission • Privacy Guaranteed
            </p>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] text-primary-foreground/30 font-mono uppercase tracking-[0.2em] text-center md:text-left">
            © {new Date().getFullYear()} Tekforge Labs. San Francisco Innovation Hub HQ.
          </p>
          <div className="flex gap-6">
            {[
              { icon: Twitter, label: "X", href: "https://x.com/TekforgeLabs" },
              { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/tekforge-labs/" },
              { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@TekforgeLabs" },
              { icon: Facebook, label: "Facebook", href: "https://web.facebook.com/TekforgeLabs/" },
              { icon: () => (
                <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-4 h-4">
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387-.113-.945-.234-2.396.048-3.427.26-.958 1.7-7.227 1.7-7.227s-.433-.867-.433-2.148c0-2.012 1.167-3.513 2.618-3.513 1.235 0 1.832.928 1.832 2.04 0 1.242-.79 3.15-1.198 4.825-.34 1.44.722 2.615 2.135 2.615 2.563 0 4.535-2.702 4.535-6.605 0-3.457-2.486-5.875-6.035-5.875-4.11 0-6.52 3.08-6.52 6.265 0 1.24.478 2.57 1.075 3.295.118.143.135.27.1.415l-.4 1.637c-.064.265-.21.32-.484.194-1.804-.84-2.93-3.478-2.93-5.602 0-4.56 3.31-8.735 9.54-8.735 5.01 0 8.905 3.57 8.905 8.335 0 4.97-3.14 8.98-7.505 8.98-1.465 0-2.84-.76-3.315-1.66l-.9 3.435c-.325 1.24-1.205 2.795-1.795 3.76 1.36.42 2.795.65 4.285.65 6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                </svg>
              ), label: "Pinterest", href: "https://www.pinterest.com/TekforgeLabs/" }
            ].map(social => (
              <a 
                key={social.label} 
                href={social.href} 
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/40 hover:text-accent transition-all duration-300 hover:-translate-y-1" 
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
