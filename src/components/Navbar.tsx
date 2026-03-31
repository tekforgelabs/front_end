import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

const navLinks = [
  { href: "/#how-it-works", label: "Automation Flow", type: "hash" },
  { href: "/#capabilities", label: "Capabilities", type: "hash" },
  { href: "/#about", label: "About", type: "hash" },
  { href: "/#use-cases", label: "Use Cases", type: "hash" },
  { href: "/#pricing", label: "Pricing", type: "hash" },
  { href: "/#faq", label: "FAQ", type: "hash" },
  { href: "/#contact", label: "Contact", type: "hash" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveHash("");
      return;
    }

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      
      // Get all hash links and their corresponding elements
      const targetElements = navLinks
        .filter(l => l.type === "hash")
        .map(link => {
          const id = link.href.split("#")[1];
          const element = document.getElementById(id);
          if (!element) return null;
          
          // Use getBoundingClientRect to get absolute top position 
          // (fixes issues with transformed offset parents like MotionWrapper)
          const rect = element.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          
          return {
            hash: link.href.replace("/", ""),
            top
          };
        })
        .filter(Boolean) as { hash: string, top: number }[];

      let currentHash = "";

      // High-precision tracking
      for (let i = targetElements.length - 1; i >= 0; i--) {
        if (targetElements[i].top <= scrollPosition) {
          currentHash = targetElements[i].hash;
          break;
        }
      }
      
      if (scrollPosition < 500) {
        currentHash = "";
      }

      if (activeHash !== currentHash) {
        setActiveHash(currentHash);
        const urlHash = currentHash || "/";
        window.history.replaceState(null, "", urlHash);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); 
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname, activeHash]);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-white/30 border-b border-white/20 shadow-sm transition-all duration-300"
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <Link 
          to="/" 
          className="flex items-center gap-3 group" 
          onClick={() => {
            if (location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <img src="/Logo.png" alt="ForgeX Logo" className="h-32 w-auto transition-transform duration-500 group-hover:scale-105" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`text-[10px] font-mono transition-all tracking-[0.2em] uppercase tech-underline py-1 ${
                activeHash === (link.type === "hash" ? link.href.replace("/", "") : link.href) 
                  ? "text-primary font-bold after:w-full" 
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link to="/engine" className={`engine-btn text-xs py-2.5 px-5 hidden sm:inline-flex ${location.pathname === "/engine" ? "ring-2 ring-primary" : ""}`}>
            Enter the Engine →
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="md:hidden p-2 text-foreground" aria-label="Open menu">
              <Menu className="w-5 h-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-white border-border">
              <SheetTitle className="font-display text-foreground text-left mt-4 text-xl">Menu</SheetTitle>
              <nav className="flex flex-col gap-6 mt-12 text-left">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setOpen(false)}
                    className={`text-sm font-mono transition-colors tracking-widest uppercase ${
                      activeHash === (link.type === "hash" ? link.href.replace("/", "") : link.href) ? "text-primary font-bold" : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  to="/engine"
                  onClick={() => setOpen(false)}
                  className={`engine-btn text-sm justify-center mt-4 ${location.pathname === "/engine" ? "ring-2 ring-primary" : ""}`}
                >
                  Enter the Engine →
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
