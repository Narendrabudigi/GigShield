import { motion } from "framer-motion";
import { Shield, CloudRain, Wind, Thermometer, AlertTriangle, CheckCircle2, Clock, Wallet, TrendingUp, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const earningsData = [
  { day: "Mon", actual: 650, protected: 0 },
  { day: "Tue", actual: 580, protected: 0 },
  { day: "Wed", actual: 200, protected: 420 },
  { day: "Thu", actual: 700, protected: 0 },
  { day: "Fri", actual: 0, protected: 620 },
  { day: "Sat", actual: 750, protected: 0 },
  { day: "Sun", actual: 680, protected: 0 },
];

const claims = [
  { id: "CLM-1042", trigger: "Heavy Rainfall (>65mm)", date: "Mar 5", amount: 420, status: "paid" },
  { id: "CLM-1043", trigger: "AQI > 400 (Severe Pollution)", date: "Mar 7", amount: 620, status: "paid" },
  { id: "CLM-1038", trigger: "Cyclone Warning", date: "Feb 28", amount: 580, status: "paid" },
];

const liveAlerts = [
  { icon: CloudRain, label: "Heavy Rain Alert", detail: "Expected 40mm+ rainfall in 3 hours", severity: "warning" as const },
  { icon: Thermometer, label: "Heat Advisory", detail: "Temperature may exceed 42°C tomorrow", severity: "info" as const },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-display font-bold">Welcome back, Rahul 👋</h1>
          <p className="text-muted-foreground">Swiggy Delivery Partner · Koramangala, Bangalore</p>
        </motion.div>

        {/* Top Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Shield, label: "Coverage Status", value: "Active", sub: "Week 12 of 2026", color: "text-accent" },
            { icon: Wallet, label: "Weekly Premium", value: "₹42", sub: "Auto-debited Mon", color: "text-primary" },
            { icon: TrendingUp, label: "Total Protected", value: "₹4,620", sub: "This month", color: "text-chart-3" },
            { icon: Clock, label: "Avg Claim Time", value: "3.2 min", sub: "Auto-processed", color: "text-accent" },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl bg-card border border-border p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <s.icon className={`h-4 w-4 ${s.color}`} />
                <span className="text-xs text-muted-foreground">{s.label}</span>
              </div>
              <div className="text-2xl font-display font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.sub}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Earnings Chart */}
          <div className="lg:col-span-2 rounded-xl bg-card border border-border p-6">
            <h3 className="font-display font-semibold mb-1">Weekly Earnings & Protection</h3>
            <p className="text-xs text-muted-foreground mb-4">Orange = Protected income from claims</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={earningsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }} />
                  <Area type="monotone" dataKey="actual" stackId="1" stroke="hsl(var(--accent))" fill="hsl(var(--accent) / 0.3)" name="Actual Earnings" />
                  <Area type="monotone" dataKey="protected" stackId="1" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.3)" name="Protected (Claim)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Live Alerts */}
          <div className="rounded-xl bg-card border border-border p-6">
            <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
              Live Disruption Alerts
            </h3>
            <div className="space-y-4">
              {liveAlerts.map((a, i) => (
                <div key={i} className={`rounded-lg p-4 border ${a.severity === "warning" ? "bg-primary/5 border-primary/20" : "bg-muted border-border"}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <a.icon className={`h-4 w-4 ${a.severity === "warning" ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="text-sm font-semibold">{a.label}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">{a.detail}</p>
                </div>
              ))}

              <div className="rounded-lg bg-muted/50 p-4 border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-semibold">Your Zone Risk</span>
                </div>
                <div className="flex items-center gap-3">
                  <Progress value={65} className="flex-1 h-2" />
                  <span className="text-xs font-semibold text-primary">Medium</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Claims */}
        <div className="mt-6 rounded-xl bg-card border border-border p-6">
          <h3 className="font-display font-semibold mb-4">Recent Claims</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="pb-3 text-muted-foreground font-medium">Claim ID</th>
                  <th className="pb-3 text-muted-foreground font-medium">Trigger</th>
                  <th className="pb-3 text-muted-foreground font-medium">Date</th>
                  <th className="pb-3 text-muted-foreground font-medium">Amount</th>
                  <th className="pb-3 text-muted-foreground font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {claims.map((c) => (
                  <tr key={c.id} className="border-b border-border/50">
                    <td className="py-3 font-mono text-xs">{c.id}</td>
                    <td className="py-3">{c.trigger}</td>
                    <td className="py-3 text-muted-foreground">{c.date}</td>
                    <td className="py-3 font-semibold">₹{c.amount}</td>
                    <td className="py-3">
                      <Badge variant="secondary" className="gap-1 bg-accent/10 text-accent border-0">
                        <CheckCircle2 className="h-3 w-3" /> Paid
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
