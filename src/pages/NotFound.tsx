import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="text-center">
        <span className="section-label mb-4 inline-block font-black text-6xl md:text-8xl opacity-10">404</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tighter">
          Route Not Found
        </h1>
        <p className="mb-10 text-lg text-muted-foreground font-mono">
          [System Error]: No logic found at {location.pathname}
        </p>
        <Link to="/" className="engine-btn">
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
