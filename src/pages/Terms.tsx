import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Scale, Clock, ShieldCheck, Mail, Phone, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="pt-32 pb-28 container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 text-primary mb-6">
              <Scale className="w-6 h-6" />
              <span className="font-mono text-sm font-bold tracking-[0.2em] uppercase">Legal Documentation</span>
            </div>
            
            <h1 className="font-display text-4xl md:text-6xl font-black mb-4 tracking-tighter">
              Terms and <span className="text-shimmer">Conditions</span>
            </h1>
            
            <div className="flex items-center gap-4 text-muted-foreground mb-12 border-b border-border pb-8">
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span className="text-sm">Last updated: March 26, 2026</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span className="text-sm">Official Version 1.0</span>
              </div>
            </div>

            <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 prose-p:text-muted-foreground prose-p:leading-relaxed prose-strong:text-foreground prose-li:text-muted-foreground prose-a:text-primary prose-a:no-underline hover:prose-a:underline">
              <p>Please read these terms and conditions carefully before using Our Service.</p>
              
              <h2>Interpretation and Definitions</h2>
              <h3>Interpretation</h3>
              <p>The words whose initial letters are capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</p>
              
              <h3>Definitions</h3>
              <p>For the purposes of these Terms and Conditions:</p>
              <ul>
                <li><strong>Affiliate</strong> means an entity that controls, is controlled by, or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.</li>
                <li><strong>Country</strong> refers to: New York, United States</li>
                <li><strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in these Terms and Conditions) refers to tekforgelabs.</li>
                <li><strong>Device</strong> means any device that can access the Service such as a computer, a cell phone or a digital tablet.</li>
                <li><strong>Service</strong> refers to the Website.</li>
                <li><strong>Terms and Conditions</strong> (also referred to as "Terms") means these Terms and Conditions, including any documents expressly incorporated by reference, which govern Your access to and use of the Service and form the entire agreement between You and the Company regarding the Service.</li>
                <li><strong>Third-Party Social Media Service</strong> means any services or content (including data, information, products or services) provided by a third party that is displayed, included, made available, or linked to through the Service.</li>
                <li><strong>Website</strong> refers to tekforgelabs, accessible from <a href="https://tekforgelabs.com" target="_blank">https://tekforgelabs.com</a></li>
                <li><strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</li>
              </ul>

              <h2>Acknowledgment</h2>
              <p>These are the Terms and Conditions governing the use of this Service and the agreement between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.</p>
              <p>Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.</p>
              <p>By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.</p>
              <p>You represent that you are over the age of 18. The Company does not permit those under 18 to use the Service.</p>
              <p>Your access to and use of the Service is also subject to Our Privacy Policy, which describes how We collect, use, and disclose personal information. Please read Our Privacy Policy carefully before using Our Service.</p>

              <h2>Links to Other Websites</h2>
              <p>Our Service may contain links to third-party websites or services that are not owned or controlled by the Company.</p>
              <p>The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third-party websites or services. You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods or services available on or through any such websites or services.</p>
              <p>We strongly advise You to read the terms and conditions and privacy policies of any third-party websites or services that You visit.</p>

              <h3>Links from a Third-Party Social Media Service</h3>
              <p>The Service may display, include, make available, or link to content or services provided by a Third-Party Social Media Service. A Third-Party Social Media Service is not owned or controlled by the Company, and the Company does not endorse or assume responsibility for any Third-Party Social Media Service.</p>
              <p>You acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with Your access to or use of any Third-Party Social Media Service, including any content, goods, or services made available through them.</p>

              <h2>Termination</h2>
              <p>We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions.</p>
              <p>Upon termination, Your right to use the Service will cease immediately.</p>

              <h2>Limitation of Liability</h2>
              <p>Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of these Terms and Your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by You through the Service or 100 USD if You haven't purchased anything through the Service.</p>
              <p>To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, loss of data or other information, for business interruption, for personal injury, loss of privacy), even if the Company or any supplier has been advised of the possibility of such damages.</p>

              <h2>"AS IS" and "AS AVAILABLE" Disclaimer</h2>
              <p>The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company, on its own behalf and on behalf of its Affiliates and its and their respective licensors and service providers, expressly disclaims all warranties, whether express, implied, statutory or otherwise, with respect to the Service.</p>

              <h2>Governing Law</h2>
              <p>The laws of the Country, excluding its conflicts of law rules, shall govern these Terms and Your use of the Service. Your use of the Application may also be subject to other local, state, national, or international laws.</p>

              <h2>Disputes Resolution</h2>
              <p>If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.</p>

              <h2>United States Legal Compliance</h2>
              <p>You represent and warrant that (i) You are not located in a country that is subject to the United States government embargo, or that has been designated by the United States government as a "terrorist supporting" country, and (ii) You are not listed on any United States government list of prohibited or restricted parties.</p>

              <h2>Changes to These Terms and Conditions</h2>
              <p>We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a revision is material We will make reasonable efforts to provide at least 30 days' notice prior to any new terms taking effect.</p>

              <div className="mt-16 p-8 bg-muted/50 border border-border rounded-2xl relative overflow-hidden group">
                 <div className="relative z-10">
                    <h2 className="!mt-0 mb-6 text-foreground">Contact Us</h2>
                    <p className="mb-8">If you have any questions about these Terms and Conditions, You can contact us using the information below:</p>
                    
                    <div className="grid md:grid-cols-2 gap-8 not-prose">
                       <div className="flex items-start gap-3">
                          <Mail className="w-5 h-5 text-primary mt-1" />
                          <div>
                             <p className="text-xs font-mono uppercase text-primary font-bold">Email</p>
                             <p className="text-sm font-medium">connect@tekforgelabs.com</p>
                          </div>
                       </div>
                       <div className="flex items-start gap-3">
                          <Phone className="w-5 h-5 text-primary mt-1" />
                          <div>
                             <p className="text-xs font-mono uppercase text-primary font-bold">Phone</p>
                             <p className="text-sm font-medium">+1 270 363 1630</p>
                          </div>
                       </div>
                       <div className="flex items-start gap-3 col-span-2">
                          <MapPin className="w-5 h-5 text-primary mt-1" />
                          <div>
                             <p className="text-xs font-mono uppercase text-primary font-bold">Address</p>
                             <p className="text-sm font-medium">95 Minna Street, Floor 4, Innovation Hub, San Francisco, CA 94105, USA</p>
                          </div>
                       </div>
                    </div>
                    <div className="mt-8 pt-6 border-t border-border">
                        <Link to="/#contact" className="engine-btn text-xs">Visit Contact Page →</Link>
                    </div>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Terms;
