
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
  Sparkles,
  UserCheck,
  UserX,
  CalendarCheck
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { dailyGymActivitySummary, DailyGymActivitySummaryOutput } from "@/ai/flows/daily-gym-activity-summary-flow";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer, Area, AreaChart, Line, LineChart, CartesianGrid } from "recharts";
import { cn } from "@/lib/utils";

const growthData = [
  { name: "Mon", signups: 12 },
  { name: "Tue", signups: 18 },
  { name: "Wed", signups: 15 },
  { name: "Thu", signups: 25 },
  { name: "Fri", signups: 22 },
  { name: "Sat", signups: 30 },
  { name: "Sun", signups: 28 },
];

const revenueData = [
  { month: "Jan", revenue: 32000 },
  { month: "Feb", revenue: 35000 },
  { month: "Mar", revenue: 31000 },
  { month: "Apr", revenue: 38000 },
  { month: "May", revenue: 42500 },
];

const attendanceData = [
  { time: "6am", count: 45 },
  { time: "9am", count: 32 },
  { time: "12pm", count: 28 },
  { time: "3pm", count: 35 },
  { time: "6pm", count: 84 },
  { time: "9pm", count: 52 },
];

const chartConfig = {
  signups: { label: "Signups", color: "hsl(var(--primary))" },
  revenue: { label: "Revenue", color: "hsl(var(--primary))" },
  count: { label: "Attendees", color: "hsl(var(--primary))" },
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[
          { label: "Total Members", value: "1,248", icon: Users, trend: "+12%", color: "text-primary" },
          { label: "Active Members", value: "1,102", icon: UserCheck, trend: "88%", color: "text-emerald-500" },
          { label: "Expired", value: "46", icon: UserX, trend: "4%", color: "text-rose-500" },
          { label: "Today Attendance", value: "84", icon: CalendarCheck, trend: "Live", color: "text-sky-500" },
          { label: "Monthly Revenue", value: "$42,500", icon: CircleDollarSign, trend: "+8.4%", color: "text-emerald-400" },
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

        {/* Growth Chart */}
        <Card className="lg:col-span-2 glass-card border-none">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-headline font-black uppercase tracking-widest text-muted-foreground">Weekly Signup Velocity</CardTitle>
          </CardHeader>
          <CardContent className="h-[250px] pt-4">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <BarChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis fontSize={10} axisLine={false} tickLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="signups" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle className="text-sm font-headline font-black uppercase tracking-widest text-muted-foreground">Monthly Revenue Chart</CardTitle>
          </CardHeader>
          <CardContent className="h-[250px]">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="month" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis fontSize={10} axisLine={false} tickLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={3} />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Attendance Chart */}
        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle className="text-sm font-headline font-black uppercase tracking-widest text-muted-foreground">Today's Attendance Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-[250px]">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="time" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis fontSize={10} axisLine={false} tickLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="count" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ fill: 'hsl(var(--primary))', r: 4 }} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
