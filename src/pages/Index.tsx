import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, Zap, Brain, CloudRain, TrendingUp, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-illustration.png";

const features = [
  { icon: Brain, title: "AI Risk Profiling", desc: "ML-powered premium calculation based on your zone, weather history, and delivery patterns." },
  { icon: CloudRain, title: "Parametric Triggers", desc: "Automatic claim initiation when weather, pollution, or disruption thresholds are breached." },
  { icon: Zap, title: "Instant Payouts", desc: "Zero-touch claims processing with instant payouts to your UPI or wallet." },
  { icon: Shield, title: "Fraud Detection", desc: "Intelligent anomaly detection prevents GPS spoofing and duplicate claims." },
];

const steps = [
  "Choose your delivery platform (Zomato, Swiggy, Zepto...)",
  "Set your operating zone & weekly hours",
  "AI calculates your personalized weekly premium",
  "Get covered instantly — claims trigger automatically",
];

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 px-6">
        <div className="absolute inset-0 opacity-5 bg-hero-gradient" />
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary mb-6">
              India's First Gig Worker Income Shield
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6">
              Your earnings,{" "}
              <span className="text-gradient">protected.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              AI-powered parametric insurance that automatically covers your lost income when extreme weather, pollution, or disruptions stop you from delivering.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/onboarding">
                <Button size="lg" className="gap-2">
                  Get Covered Now <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline">
                  View Demo Dashboard
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-6 mt-8 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-accent" /> Weekly pricing from ₹29</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-accent" /> Zero paperwork</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <img src={heroImage} alt="Delivery partner protected by GigShield" className="w-full max-w-md animate-float" />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">How GigShield Works</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Powered by AI and real-time data, your coverage activates the moment disruptions hit.</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl bg-card p-6 card-glow border border-border hover:border-primary/30 transition-colors"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 px-6 bg-muted/50">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl font-display font-bold text-center mb-12">Get covered in 4 simple steps</h2>
          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-display font-bold text-sm">{i + 1}</span>
                <p className="text-foreground pt-1">{step}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/onboarding">
              <Button size="lg" className="gap-2">Start Onboarding <ArrowRight className="h-4 w-4" /></Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "₹29/wk", label: "Starting Premium" },
              { value: "< 5 min", label: "Claim Settlement" },
              { value: "98%", label: "Auto-Claim Rate" },
              { value: "50K+", label: "Workers Protected" },
            ].map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="text-3xl md:text-4xl font-display font-bold text-gradient">{s.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            <span className="font-display font-bold">GigShield</span>
          </div>
          <p className="text-sm text-muted-foreground">AI-Powered Parametric Insurance for India's Gig Economy</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
