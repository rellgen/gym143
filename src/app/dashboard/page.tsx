"use client";

import { useEffect, useState } from "react";
import { 
  Users, 
  UserCheck, 
  Calendar, 
  TrendingUp, 
  Zap,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent, 
  ChartConfig 
} from "@/components/ui/chart";
import { 
  Bar, 
  BarChart, 
  CartesianGrid, 
  XAxis, 
  YAxis, 
  ResponsiveContainer, 
  Line, 
  LineChart, 
  Area, 
  AreaChart,
  Tooltip
} from "recharts";
import { dailyGymActivitySummary } from "@/ai/flows/daily-gym-activity-summary-flow";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

const statsData = [
  { label: "Total Members", value: "1,284", change: "+12.5%", trend: "up", icon: Users, color: "text-primary" },
  { label: "Active Members", value: "956", change: "+8.2%", trend: "up", icon: UserCheck, color: "text-emerald-500" },
  { label: "Today Attendance", value: "142", change: "-2.4%", trend: "down", icon: Calendar, color: "text-accent" },
  { label: "Monthly Revenue", value: "$12,450", change: "+18.3%", trend: "up", icon: TrendingUp, color: "text-amber-500" },
];

const memberGrowthData = [
  { name: "Jan", total: 800 },
  { name: "Feb", total: 920 },
  { name: "Mar", total: 1050 },
  { name: "Apr", total: 1120 },
  { name: "May", total: 1210 },
  { name: "Jun", total: 1284 },
];

const revenueData = [
  { name: "Mon", revenue: 1200 },
  { name: "Tue", revenue: 1800 },
  { name: "Wed", revenue: 1500 },
  { name: "Thu", revenue: 2100 },
  { name: "Fri", revenue: 2800 },
  { name: "Sat", revenue: 3200 },
  { name: "Sun", revenue: 2400 },
];

const attendanceData = [
  { time: "6 AM", count: 25 },
  { time: "9 AM", count: 45 },
  { time: "12 PM", count: 30 },
  { time: "3 PM", count: 40 },
  { time: "6 PM", count: 65 },
  { time: "9 PM", count: 35 },
];

const chartConfig = {
  total: { label: "Total Members", color: "hsl(var(--primary))" },
  revenue: { label: "Revenue", color: "hsl(var(--accent))" },
  attendance: { label: "Attendance", color: "hsl(var(--chart-3))" },
} satisfies ChartConfig;

export default function DashboardPage() {
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const fetchAiSummary = async () => {
    setIsAiLoading(true);
    try {
      const result = await dailyGymActivitySummary({
        currentDate: new Date().toLocaleDateString(),
        newSignUps: ["Michael Brown (Premium)", "Sarah Jenkins (Student)", "David Wilson (Gold)"],
        attendanceHighlights: ["Yoga class hit 95% capacity", "Morning peak hour up 15%"],
        pendingIssues: ["Treadmill 4 needs belt replacement"]
      });
      setAiSummary(result.summary);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setIsAiLoading(false);
    }
  };

  useEffect(() => {
    fetchAiSummary();
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-foreground">Overview</h1>
          <p className="text-muted-foreground mt-1">Welcome back to your hub, Alex.</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 px-3 py-1">
            <Zap className="w-3 h-3 mr-1" /> System Live
          </Badge>
          <div className="text-sm font-medium text-muted-foreground">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((stat, idx) => (
          <Card key={idx} className="glass-card border-none hover:translate-y-[-4px] transition-transform duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg bg-white/5 border border-white/5`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className={cn(
                  "flex items-center text-xs font-semibold",
                  stat.trend === 'up' ? "text-emerald-500" : "text-rose-500"
                )}>
                  {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
                  {stat.change}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold mt-1 text-foreground">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Growth Chart */}
        <Card className="lg:col-span-2 glass-card border-none">
          <CardHeader>
            <CardTitle className="text-lg font-headline flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" /> Member Growth
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <AreaChart data={memberGrowthData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                <Tooltip content={<ChartTooltipContent />} />
                <Area type="monotone" dataKey="total" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* AI Assistant Tool */}
        <Card className="glass-card border-none bg-primary/5 border border-primary/10 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Sparkles className="w-24 h-24 text-primary" />
          </div>
          <CardHeader>
            <CardTitle className="text-lg font-headline flex items-center gap-2 text-primary">
              <Sparkles className="w-5 h-5" /> AI Admin Assistant
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col h-full">
            <div className="flex-1">
              {isAiLoading ? (
                <div className="space-y-3">
                  <div className="h-4 bg-primary/20 rounded animate-pulse w-full"></div>
                  <div className="h-4 bg-primary/20 rounded animate-pulse w-[90%]"></div>
                  <div className="h-4 bg-primary/20 rounded animate-pulse w-[95%]"></div>
                  <div className="h-4 bg-primary/20 rounded animate-pulse w-[80%]"></div>
                </div>
              ) : (
                <ScrollArea className="h-[260px] pr-4">
                  <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                    {aiSummary || "No insights generated yet. Click to analyze today's activity."}
                  </p>
                </ScrollArea>
              )}
            </div>
            <Button 
              variant="outline" 
              className="mt-4 border-primary/20 hover:bg-primary/20 text-primary w-full"
              onClick={fetchAiSummary}
              disabled={isAiLoading}
            >
              <Zap className="w-4 h-4 mr-2" /> 
              {isAiLoading ? "Analyzing..." : "Refresh Insights"}
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle className="text-lg font-headline flex items-center gap-2">
              <CircleDollarSign className="w-5 h-5 text-accent" /> Revenue Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[250px]">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} dy={10} />
                <Tooltip content={<ChartTooltipContent />} />
                <Bar dataKey="revenue" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Attendance Chart */}
        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle className="text-lg font-headline flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-emerald-500" /> Hourly Attendance
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[250px]">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} dy={10} />
                <Tooltip content={<ChartTooltipContent />} />
                <Line type="stepAfter" dataKey="count" stroke="hsl(var(--chart-3))" strokeWidth={3} dot={{ r: 4, fill: 'hsl(var(--chart-3))', strokeWidth: 2, stroke: 'hsl(var(--background))' }} />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Icons import fix
import { 
  CircleDollarSign, 
  CalendarCheck 
} from "lucide-react";
import { cn } from "@/lib/utils";
