import { motion, useScroll, useTransform } from "framer-motion";
import { ReactNode, useRef } from "react";

interface MotionWrapperProps {
  children: ReactNode;
  direction?: "left" | "right" | "up" | "center";
  delay?: number;
  className?: string;
  parallax?: boolean;
}

export const MotionWrapper = ({ 
  children, 
  direction = "up", 
  delay = 0, 
  className = "",
  parallax = false
}: MotionWrapperProps) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, parallax ? -20 : 0]);

  const variants = {
    hidden: { 
      opacity: 0, 
      x: direction === "left" ? -50 : direction === "right" ? 50 : 0, 
      y: direction === "up" ? 30 : 0,
      scale: direction === "center" ? 0.98 : 1
    },
    visible: { 
      opacity: 1, 
      x: 0, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.8, 
        delay, 
        ease: [0.25, 0.1, 0.25, 1],
        staggerChildren: 0.1
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={variants}
      style={{ y: parallaxY }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggeredGroup = ({ children, delay = 0, className = "" }: { children: ReactNode, delay?: number, className?: string }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={{
        visible: {
          transition: {
            staggerChildren: 0.1,
            delayChildren: delay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
