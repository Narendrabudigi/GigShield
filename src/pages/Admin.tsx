import { motion } from "framer-motion";
import { Shield, Users, AlertTriangle, TrendingDown, TrendingUp, BarChart3, Brain, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";

const weeklyData = [
  { week: "W7", premiums: 48000, claims: 22000 },
  { week: "W8", premiums: 52000, claims: 18000 },
  { week: "W9", premiums: 55000, claims: 35000 },
  { week: "W10", premiums: 51000, claims: 28000 },
  { week: "W11", premiums: 58000, claims: 21000 },
  { week: "W12", premiums: 60000, claims: 32000 },
];

const triggerBreakdown = [
  { name: "Heavy Rain", value: 42 },
  { name: "Extreme Heat", value: 25 },
  { name: "Pollution (AQI)", value: 18 },
  { name: "Curfew/Strike", value: 10 },
  { name: "Other", value: 5 },
];

const COLORS = [
  "hsl(var(--primary))",
  "hsl(var(--accent))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

const fraudAlerts = [
  { id: "FRD-201", type: "GPS Spoofing", worker: "ID-8842", confidence: 92, status: "flagged" },
  { id: "FRD-198", type: "Duplicate Claim", worker: "ID-7231", confidence: 87, status: "flagged" },
  { id: "FRD-195", type: "False Weather Data", worker: "ID-4510", confidence: 78, status: "review" },
];

const predictionData = [
  { day: "Mon", rain: 30, heat: 10, pollution: 20 },
  { day: "Tue", rain: 45, heat: 15, pollution: 25 },
  { day: "Wed", rain: 80, heat: 20, pollution: 30 },
  { day: "Thu", rain: 60, heat: 35, pollution: 45 },
  { day: "Fri", rain: 25, heat: 50, pollution: 55 },
  { day: "Sat", rain: 15, heat: 45, pollution: 40 },
  { day: "Sun", rain: 10, heat: 30, pollution: 25 },
];

const Admin = () => {
  const lossRatio = ((32000 / 60000) * 100).toFixed(1);

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-display font-bold">Admin Analytics</h1>
          <p className="text-muted-foreground">Insurer dashboard · Real-time platform overview</p>
        </motion.div>

        {/* KPI Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { icon: Users, label: "Active Policies", value: "1,247", change: "+12%", up: true },
            { icon: TrendingDown, label: "Loss Ratio", value: `${lossRatio}%`, change: "Target <60%", up: false },
            { icon: Shield, label: "Claims This Week", value: "89", change: "+23 vs last", up: true },
            { icon: AlertTriangle, label: "Fraud Alerts", value: "3", change: "2 high confidence", up: false },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="rounded-xl bg-card border border-border p-5">
              <div className="flex items-center gap-2 mb-3">
                <s.icon className="h-4 w-4 text-primary" />
                <span className="text-xs text-muted-foreground">{s.label}</span>
              </div>
              <div className="text-2xl font-display font-bold">{s.value}</div>
              <div className={`text-xs mt-1 flex items-center gap-1 ${s.up ? "text-accent" : "text-muted-foreground"}`}>
                {s.up && <TrendingUp className="h-3 w-3" />}
                {s.change}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Premiums vs Claims */}
          <div className="lg:col-span-2 rounded-xl bg-card border border-border p-6">
            <h3 className="font-display font-semibold mb-4">Premiums vs Claims (Weekly)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="week" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }} />
                  <Bar dataKey="premiums" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} name="Premiums Collected" />
                  <Bar dataKey="claims" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Claims Paid" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Trigger Breakdown */}
          <div className="rounded-xl bg-card border border-border p-6">
            <h3 className="font-display font-semibold mb-4">Claim Triggers</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={triggerBreakdown} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {triggerBreakdown.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-2">
              {triggerBreakdown.map((t, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  <span className="h-2 w-2 rounded-full" style={{ background: COLORS[i] }} />
                  <span className="text-muted-foreground flex-1">{t.name}</span>
                  <span className="font-semibold">{t.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Predictive + Fraud */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Predictive */}
          <div className="rounded-xl bg-card border border-border p-6">
            <h3 className="font-display font-semibold mb-1 flex items-center gap-2">
              <Brain className="h-4 w-4 text-primary" />
              Next Week Disruption Forecast
            </h3>
            <p className="text-xs text-muted-foreground mb-4">AI-predicted disruption probability (%)</p>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={predictionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8, fontSize: 12 }} />
                  <Legend />
                  <Line type="monotone" dataKey="rain" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={false} name="Rain" />
                  <Line type="monotone" dataKey="heat" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} name="Heat" />
                  <Line type="monotone" dataKey="pollution" stroke="hsl(var(--chart-4))" strokeWidth={2} dot={false} name="Pollution" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Fraud Detection */}
          <div className="rounded-xl bg-card border border-border p-6">
            <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              Fraud Detection Alerts
            </h3>
            <div className="space-y-4">
              {fraudAlerts.map((f) => (
                <div key={f.id} className="rounded-lg border border-border p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs text-muted-foreground">{f.id}</span>
                    <Badge variant={f.status === "flagged" ? "destructive" : "secondary"} className="text-xs">
                      {f.status === "flagged" ? "Flagged" : "Under Review"}
                    </Badge>
                  </div>
                  <div className="text-sm font-semibold mb-1">{f.type}</div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Worker: {f.worker}</span>
                    <span>Confidence: {f.confidence}%</span>
                  </div>
                  <Progress value={f.confidence} className="mt-2 h-1.5" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
