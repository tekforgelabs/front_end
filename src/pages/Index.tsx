import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatusBar from "@/components/StatusBar";
import HowItWorks from "@/components/HowItWorks";
import Capabilities from "@/components/Capabilities";
import AboutUs from "@/components/AboutUs";
import LiveEngine from "@/components/LiveEngine";
import UseCases from "@/components/UseCases";
import Testimonials from "@/components/Testimonials";
import Metrics from "@/components/Metrics";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import CookieConsent from "@/components/CookieConsent";

import { MotionWrapper } from "@/components/MotionWrapper";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <HeroSection />
      
      <MotionWrapper direction="up" delay={0.1}>
        <StatusBar />
      </MotionWrapper>

      <MotionWrapper direction="up">
        <HowItWorks />
      </MotionWrapper>

      <MotionWrapper direction="left">
        <Capabilities />
      </MotionWrapper>

      <MotionWrapper direction="right">
        <AboutUs />
      </MotionWrapper>

      <MotionWrapper direction="up">
        <LiveEngine />
      </MotionWrapper>

      <MotionWrapper direction="up">
        <UseCases />
      </MotionWrapper>

      <MotionWrapper direction="up">
        <Testimonials />
      </MotionWrapper>

      <MotionWrapper direction="up">
        <Metrics />
      </MotionWrapper>

      <MotionWrapper direction="up">
        <Pricing />
      </MotionWrapper>

      <MotionWrapper direction="up">
        <FAQ />
      </MotionWrapper>

      <MotionWrapper direction="up">
        <Contact />
      </MotionWrapper>

      <MotionWrapper direction="up">
        <FinalCTA />
      </MotionWrapper>

      <Footer />
      <ScrollToTop />
      <CookieConsent />
    </div>
  );
};

export default Index;
