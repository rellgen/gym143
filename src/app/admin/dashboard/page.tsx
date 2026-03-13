
"use client";

import { useEffect, useState } from "react";
import { 
  Users, 
  TrendingUp, 
  CircleDollarSign, 
  Activity,
  ArrowUpRight,
  UserPlus,
  AlertTriangle,
  FileText,
  Sparkles,
  Calendar
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { dailyGymActivitySummary, DailyGymActivitySummaryOutput } from "@/ai/flows/daily-gym-activity-summary-flow";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { cn } from "@/lib/utils";

const chartData = [
  { name: "Mon", signups: 12 },
  { name: "Tue", signups: 18 },
  { name: "Wed", signups: 15 },
  { name: "Thu", signups: 25 },
  { name: "Fri", signups: 22 },
  { name: "Sat", signups: 30 },
  { name: "Sun", signups: 28 },
];

const chartConfig = {
  signups: {
    label: "Signups",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export default function AdminDashboardPage() {
  const [summary, setSummary] = useState<DailyGymActivitySummaryOutput | null>(null);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);

  useEffect(() => {
    async function fetchSummary() {
      setIsLoadingSummary(true);
      try {
        const result = await dailyGymActivitySummary({
          currentDate: new Date().toLocaleDateString(),
          newSignUps: ["John Doe (Gold)", "Jane Smith (Premium)", "Mike Ross (Basic)"],
          attendanceHighlights: ["Morning HIIT: 95% capacity", "Evening Yoga: 88% capacity"],
          pendingIssues: ["Treadmill 4 maintenance required", "Water cooler filter replacement"]
        });
        setSummary(result);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoadingSummary(false);
      }
    }
    fetchSummary();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase">
            Admin <span className="text-primary">Headquarters</span>
          </h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <Activity className="w-3 h-3 text-primary" /> System Online • 4 Admins Active
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button className="gradient-button gap-2">
            <UserPlus className="w-4 h-4" /> New Member
          </Button>
        </div>
      </div>

      {/* Top Level Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Members", value: "1,248", icon: Users, trend: "+12%", color: "text-primary" },
          { label: "Revenue (MTD)", value: "$42,500", icon: CircleDollarSign, trend: "+8.4%", color: "text-emerald-500" },
          { label: "Active Sessions", value: "84", icon: Activity, trend: "Live", color: "text-sky-500" },
          { label: "Pending Alerts", value: "3", icon: AlertTriangle, trend: "Urgent", color: "text-rose-500" },
        ].map((stat, idx) => (
          <Card key={idx} className="glass-card border-none hover:neon-border transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-white/5 rounded-xl border border-white/5">
                  <stat.icon className={cn("w-5 h-5", stat.color)} />
                </div>
                <Badge variant="outline" className="text-[10px] border-white/10 text-muted-foreground uppercase font-black">
                  {stat.trend}
                </Badge>
              </div>
              <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{stat.label}</p>
              <h4 className="text-2xl font-black mt-1">{stat.value}</h4>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI Daily Summary */}
        <Card className="lg:col-span-1 glass-card border-none bg-primary/5 border border-primary/20 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <Sparkles className="w-24 h-24 text-primary" />
          </div>
          <CardHeader>
            <CardTitle className="text-sm font-headline flex items-center gap-2 text-primary font-black uppercase tracking-widest">
              <Sparkles className="w-4 h-4" /> AI Operations Brief
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoadingSummary ? (
              <div className="space-y-2 animate-pulse">
                <div className="h-4 bg-white/5 rounded w-full"></div>
                <div className="h-4 bg-white/5 rounded w-5/6"></div>
                <div className="h-4 bg-white/5 rounded w-4/6"></div>
              </div>
            ) : (
              <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line bg-white/5 p-4 rounded-2xl border border-white/5">
                {summary?.summary || "Analyzing daily data..."}
              </div>
            )}
            <Button variant="ghost" className="w-full text-xs font-black uppercase text-primary hover:bg-primary/10">
              Refresh Insights
            </Button>
          </CardContent>
        </Card>

        {/* Signup Growth Chart */}
        <Card className="lg:col-span-2 glass-card border-none">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-headline font-black uppercase tracking-widest text-muted-foreground">Weekly Signup Velocity</CardTitle>
            <div className="flex items-center gap-2">
              <Badge className="bg-primary/20 text-primary border-primary/30">Growth: 14%</Badge>
            </div>
          </CardHeader>
          <CardContent className="h-[250px] pt-4">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <XAxis 
                    dataKey="name" 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                    fontWeight="bold"
                  />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false} 
                    fontWeight="bold"
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar 
                    dataKey="signups" 
                    fill="var(--color-signups)" 
                    radius={[4, 4, 0, 0]} 
                    opacity={0.8}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Operational Task List */}
      <Card className="glass-card border-none">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-headline font-black uppercase tracking-tight">Pending Tasks</CardTitle>
          <Button variant="outline" className="text-[10px] border-white/10 font-black h-8">VIEW FULL LOG</Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { task: "Approve 12 New Memberships", dept: "Registrar", priority: "High" },
              { task: "Repair Treadmill #4 (Sensor Error)", dept: "Maintenance", priority: "Medium" },
              { task: "Update Yoga Class Schedule", dept: "Operations", priority: "Low" },
            ].map((task, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-all cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    task.priority === 'High' ? 'bg-rose-500' : task.priority === 'Medium' ? 'bg-amber-500' : 'bg-primary'
                  )} />
                  <div>
                    <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{task.task}</p>
                    <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{task.dept} • {task.priority} Priority</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
