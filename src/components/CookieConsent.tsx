import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = (value: string) => {
    localStorage.setItem("cookie-consent", value);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <div className="container mx-auto max-w-4xl">
            <div className="bg-card border border-border rounded-xl p-5 md:p-6 shadow-engine flex flex-col md:flex-row items-start md:items-center gap-4">
              <Cookie className="w-6 h-6 text-primary shrink-0 mt-0.5 md:mt-0" />
              <p className="text-sm text-muted-foreground flex-1 font-body">
                We use cookies to enhance your experience and analyze site traffic. By continuing, you agree to our use of cookies.
              </p>
              <div className="flex items-center gap-3 shrink-0">
                <Button variant="ghost" size="sm" onClick={() => accept("essential")}>
                  Essential only
                </Button>
                <Button size="sm" onClick={() => accept("all")}>
                  Accept all
                </Button>
                <button
                  onClick={() => accept("dismissed")}
                  className="ml-1 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  aria-label="Close cookie banner"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
