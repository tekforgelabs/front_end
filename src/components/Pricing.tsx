import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    desc: "For individual developers exploring AI-assisted workflows.",
    features: [
      "AI code generation (100 requests/mo)",
      "1 automation pipeline",
      "Community support",
      "Basic deployment",
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/mo",
    desc: "For teams shipping fast with full automation capabilities.",
    features: [
      "Unlimited AI code generation",
      "25 automation pipelines",
      "Priority support",
      "Multi-cloud deployment",
      "Advanced integrations",
      "Team collaboration",
    ],
    cta: "Start Pro Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For organizations requiring dedicated infrastructure and SLAs.",
    features: [
      "Everything in Pro",
      "Unlimited pipelines",
      "Dedicated GPU cluster",
      "99.99% SLA",
      "SSO & RBAC",
      "Custom integrations",
      "24/7 engineering support",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-28">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-label mb-3 inline-block">Pricing</span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Choose Your Engine
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Scale from prototype to production with the right plan.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className={`relative rounded-2xl border p-8 flex flex-col transition-all duration-300 ${
                tier.highlight
                  ? "bg-primary text-primary-foreground border-primary shadow-engine scale-[1.03]"
                  : "bg-card text-card-foreground border-border shadow-card-engine hover:shadow-card-engine-hover"
              }`}
            >
              {tier.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-display font-bold tracking-widest uppercase bg-accent text-accent-foreground px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <div className="mb-6">
                <h3 className="font-display text-lg font-semibold mb-1">{tier.name}</h3>
                <p className={`text-sm mb-4 ${tier.highlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                  {tier.desc}
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold">{tier.price}</span>
                  {tier.period && (
                    <span className={`text-sm ${tier.highlight ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                      {tier.period}
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${tier.highlight ? "text-accent" : "text-secondary"}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/engine"
                className={`block text-center font-display font-semibold text-sm py-3 rounded-lg transition-all duration-300 ${
                  tier.highlight
                    ? "bg-accent text-accent-foreground hover:opacity-90"
                    : "engine-btn-outline w-full justify-center"
                }`}
              >
                {tier.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
