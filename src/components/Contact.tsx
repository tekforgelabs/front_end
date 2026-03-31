import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Youtube, Instagram, Linkedin, Twitter, Facebook, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useForm, ValidationError } from '@formspree/react';
import { useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

const Contact = () => {
  const [state, handleSubmit] = useForm("mwvwkrnl");
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const handleCustomSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!recaptchaRef.current?.getValue()) {
      alert("Please complete the reCAPTCHA to send your message.");
      return;
    }
    handleSubmit(e);
  };

  return (
    <section id="contact" className="py-28 bg-muted/40 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-label mb-3 inline-block text-primary uppercase tracking-widest text-xs font-bold font-mono">Connect With Us</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">Get in Touch</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Ready to scale your automation? Our team at Tekforge Labs is here to help.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-primary/20">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-foreground mb-1">Our Headquarters</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  95 Minna Street, Floor 4,<br />
                  Innovation Hub, San Francisco,<br />
                  CA 94105, USA
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-accent/20">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-foreground mb-1">Direct Line</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  +1 270 363 1630 (Direct)
                </p>
              </div>
            </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-primary flex-shrink-0 shadow-lg shadow-secondary/20">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg text-foreground mb-1">Support</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    connect@tekforgelabs.com<br />
                    Available 24/7 for Enterprise
                  </p>
                </div>
              </div>
            
            <div className="p-6 bg-card border border-border rounded-xl mt-12 shadow-card-engine transition-all hover:shadow-card-hover-engine overflow-hidden relative group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Send className="w-20 h-20 -rotate-45" />
                </div>
                <h4 className="font-display font-bold text-foreground mb-2">Social Hubs</h4>
                <p className="text-xs text-muted-foreground mb-4 font-mono uppercase tracking-widest text-primary font-bold">Tekforge Labs</p>
                <div className="flex gap-3">
                    {[
                      { icon: Twitter, label: "X", href: "https://x.com/TekforgeLabs" },
                      { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/company/tekforge-labs/" },
                      { icon: () => (
                        <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-4 h-4">
                          <path d="M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387-.113-.945-.234-2.396.048-3.427.26-.958 1.7-7.227 1.7-7.227s-.433-.867-.433-2.148c0-2.012 1.167-3.513 2.618-3.513 1.235 0 1.832.928 1.832 2.04 0 1.242-.79 3.15-1.198 4.825-.34 1.44.722 2.615 2.135 2.615 2.563 0 4.535-2.702 4.535-6.605 0-3.457-2.486-5.875-6.035-5.875-4.11 0-6.52 3.08-6.52 6.265 0 1.24.478 2.57 1.075 3.295.118.143.135.27.1.415l-.4 1.637c-.064.265-.21.32-.484.194-1.804-.84-2.93-3.478-2.93-5.602 0-4.56 3.31-8.735 9.54-8.735 5.01 0 8.905 3.57 8.905 8.335 0 4.97-3.14 8.98-7.505 8.98-1.465 0-2.84-.76-3.315-1.66l-.9 3.435c-.325 1.24-1.205 2.795-1.795 3.76 1.36.42 2.795.65 4.285.65 6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                        </svg>
                      ), label: "Pinterest", href: "https://www.pinterest.com/TekforgeLabs/" },
                      { icon: Youtube, label: "YouTube", href: "https://www.youtube.com/@TekforgeLabs" },
                      { icon: Facebook, label: "Facebook", href: "https://web.facebook.com/TekforgeLabs/" }
                    ].map(social => (
                      <a 
                        key={social.label} 
                        href={social.href} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-all transition-colors duration-300" 
                        aria-label={social.label}
                      >
                        <social.icon className="w-4 h-4" />
                      </a>
                    ))}
                </div>
            </div>
          </div>

          {/* Form Area */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-2xl p-8 md:p-10 shadow-engine relative min-h-[500px] flex flex-col justify-center"
            >
              {state.succeeded ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">Transmission Received</h3>
                  <p className="text-muted-foreground mb-8">
                    Thank you for joining our mission. A Tekforge Labs representative will reach out to you within 24 hours.
                  </p>
                  <Button 
                    onClick={() => window.location.reload()} 
                    variant="outline"
                    className="rounded-xl font-display font-bold"
                  >
                    Send Another message
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleCustomSubmit} className="space-y-6 relative z-10">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="full-name" className="text-sm font-display font-semibold text-foreground ml-1">Full Name</label>
                      <input
                        id="full-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Enter your name"
                        className="w-full bg-muted/30 border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-display font-semibold text-foreground ml-1">Email Address</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="jane@company.com"
                        className="w-full bg-muted/30 border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      />
                      <ValidationError prefix="Email" field="email" errors={state.errors} className="text-xs text-destructive mt-1 ml-1" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-display font-semibold text-foreground ml-1">Subject</label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="Inquiry about Enterprise"
                      className="w-full bg-muted/30 border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-display font-semibold text-foreground ml-1">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="How can we help your team?"
                      className="w-full bg-muted/30 border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                    ></textarea>
                    <ValidationError prefix="Message" field="message" errors={state.errors} className="text-xs text-destructive mt-1 ml-1" />
                  </div>

                  <div className="flex justify-center py-2">
                    <ReCAPTCHA
                      ref={recaptchaRef}
                      sitekey="6LcMo5gsAAAAAJXdzDXcX2_UPno-UezMaQ-8yUbi"
                      theme="light"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    disabled={state.submitting}
                    className="w-full text-white font-display font-bold py-6 rounded-xl hover:scale-[1.01] transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {state.submitting ? "Sending Transmission..." : "Send Transmission"}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
