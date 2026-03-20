import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, ArrowLeft, Shield, MapPin, Bike, CreditCard, CheckCircle2 } from "lucide-react";

const platforms = ["Zomato", "Swiggy", "Zepto", "Blinkit", "Amazon", "Flipkart", "Dunzo"];
const cities = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Pune", "Kolkata", "Jaipur"];

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    platform: "",
    city: "",
    zone: "",
    weeklyHours: "",
    avgEarnings: "",
  });

  const update = (key: string, val: string) => setForm((p) => ({ ...p, [key]: val }));

  const weeklyPremium = (() => {
    const base = 29;
    const hours = parseInt(form.weeklyHours) || 40;
    const earnings = parseInt(form.avgEarnings) || 3000;
    const riskFactor = form.city === "Mumbai" || form.city === "Chennai" ? 1.3 : form.city === "Delhi" ? 1.2 : 1.0;
    return Math.round(base + (hours / 50) * 10 + (earnings / 5000) * 15 * riskFactor);
  })();

  const maxPayout = Math.round((parseInt(form.avgEarnings) || 3000) * 0.7);

  const steps = [
    {
      title: "Personal Details",
      icon: Bike,
      content: (
        <div className="space-y-4">
          <div>
            <Label>Full Name</Label>
            <Input placeholder="Enter your name" value={form.name} onChange={(e) => update("name", e.target.value)} />
          </div>
          <div>
            <Label>Phone Number</Label>
            <Input placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
          </div>
          <div>
            <Label>Delivery Platform</Label>
            <Select value={form.platform} onValueChange={(v) => update("platform", v)}>
              <SelectTrigger><SelectValue placeholder="Select platform" /></SelectTrigger>
              <SelectContent>
                {platforms.map((p) => <SelectItem key={p} value={p}>{p}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
      ),
    },
    {
      title: "Operating Zone",
      icon: MapPin,
      content: (
        <div className="space-y-4">
          <div>
            <Label>City</Label>
            <Select value={form.city} onValueChange={(v) => update("city", v)}>
              <SelectTrigger><SelectValue placeholder="Select city" /></SelectTrigger>
              <SelectContent>
                {cities.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Zone / Area</Label>
            <Input placeholder="e.g. Andheri West, Koramangala" value={form.zone} onChange={(e) => update("zone", e.target.value)} />
          </div>
          <div>
            <Label>Average Weekly Working Hours</Label>
            <Input type="number" placeholder="e.g. 40" value={form.weeklyHours} onChange={(e) => update("weeklyHours", e.target.value)} />
          </div>
          <div>
            <Label>Average Weekly Earnings (₹)</Label>
            <Input type="number" placeholder="e.g. 4000" value={form.avgEarnings} onChange={(e) => update("avgEarnings", e.target.value)} />
          </div>
        </div>
      ),
    },
    {
      title: "Your AI-Powered Plan",
      icon: CreditCard,
      content: (
        <div className="space-y-6">
          <div className="rounded-xl bg-primary/5 border border-primary/20 p-6">
            <div className="text-center mb-4">
              <div className="text-sm text-muted-foreground mb-1">Your Weekly Premium</div>
              <div className="text-5xl font-display font-bold text-gradient">₹{weeklyPremium}</div>
              <div className="text-sm text-muted-foreground mt-1">per week</div>
            </div>
            <div className="space-y-3 pt-4 border-t border-border">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Max Weekly Payout</span>
                <span className="font-semibold">₹{maxPayout}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Coverage Triggers</span>
                <span className="font-semibold">Weather, Pollution, Curfews</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Claim Processing</span>
                <span className="font-semibold">Automatic (Zero-touch)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Risk Zone</span>
                <span className="font-semibold">{form.city || "—"}, {form.zone || "—"}</span>
              </div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground text-center">
            Premium calculated using AI risk modeling based on your zone's historical weather, disruption frequency, and earnings profile.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="container mx-auto max-w-lg">
        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <div key={i} className="flex-1 flex items-center gap-2">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                {i < step ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
              </div>
              {i < steps.length - 1 && <div className={`h-0.5 flex-1 rounded ${i < step ? "bg-primary" : "bg-border"}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="rounded-xl bg-card border border-border p-8 card-glow">
              <div className="flex items-center gap-3 mb-6">
                {(() => { const Icon = steps[step].icon; return <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10"><Icon className="h-5 w-5 text-primary" /></div>; })()}
                <h2 className="text-xl font-display font-bold">{steps[step].title}</h2>
              </div>
              {steps[step].content}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-6">
          <Button variant="outline" onClick={() => setStep((s) => s - 1)} disabled={step === 0} className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          {step < steps.length - 1 ? (
            <Button onClick={() => setStep((s) => s + 1)} className="gap-2">
              Next <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={() => navigate("/dashboard")} className="gap-2">
              <Shield className="h-4 w-4" /> Activate Coverage
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
