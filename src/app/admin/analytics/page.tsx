
"use client";

import { useMemo } from "react";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  CreditCard, 
  ArrowUpRight,
  Activity,
  BarChart3,
  PieChart as PieChartIcon,
  Loader2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent,
  type ChartConfig
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, Pie, PieChart } from "recharts";
import { cn } from "@/lib/utils";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection } from "firebase/firestore";

const PLAN_PRICES: Record<string, number> = {
  "Elite Monthly": 1499,
  "Sprint 3-Month": 3999,
  "Immortal Yearly": 10999,
};

const chartConfig = {
  revenue: { label: "Revenue", color: "hsl(var(--primary))" },
} satisfies ChartConfig;

export default function AnalyticsPage() {
  const firestore = useFirestore();
  const membersRef = useMemoFirebase(() => collection(firestore, "members"), [firestore]);
  const { data: members = [], isLoading } = useCollection(membersRef);

  const stats = useMemo(() => {
    if (!members) return { totalRevenue: 0, activeCount: 0, avgValue: 0, distribution: [] };

    let totalRevenue = 0;
    let activeCount = 0;
    const planCounts: Record<string, number> = {
      "Elite Monthly": 0,
      "Sprint 3-Month": 0,
      "Immortal Yearly": 0,
    };

    const now = new Date();

    members.forEach((m: any) => {
      const price = PLAN_PRICES[m.plan || m.type] || 0;
      totalRevenue += price;
      
      const expiry = new Date(m.expiryDate);
      if (expiry > now) {
        activeCount++;
      }

      const planName = m.plan || m.type;
      if (planCounts[planName] !== undefined) {
        planCounts[planName]++;
      }
    });

    const totalCount = members.length || 1;
    const distribution = [
      { name: "Elite Monthly", value: Math.round((planCounts["Elite Monthly"] / totalCount) * 100), color: "hsl(var(--primary))" },
      { name: "Sprint 3-Month", value: Math.round((planCounts["Sprint 3-Month"] / totalCount) * 100), color: "hsl(var(--chart-2))" },
      { name: "Immortal Yearly", value: Math.round((planCounts["Immortal Yearly"] / totalCount) * 100), color: "hsl(var(--chart-3))" },
    ].filter(d => d.value > 0);

    return {
      totalRevenue,
      activeCount,
      avgValue: Math.round(totalRevenue / totalCount),
      distribution
    };
  }, [members]);

  // Simulated monthly data derived from live totals for visualization
  const revenueData = [
    { month: "Jan", revenue: Math.round(stats.totalRevenue * 0.15) },
    { month: "Feb", revenue: Math.round(stats.totalRevenue * 0.18) },
    { month: "Mar", revenue: Math.round(stats.totalRevenue * 0.22) },
    { month: "Apr", revenue: Math.round(stats.totalRevenue * 0.12) },
    { month: "May", revenue: Math.round(stats.totalRevenue * 0.10) },
    { month: "Current", revenue: Math.round(stats.totalRevenue * 0.23) },
  ];

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <p className="text-[10px] font-black uppercase tracking-widest text-primary">Calculating Real-Time Metrics...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase italic">
            Revenue <span className="text-primary">Analytics</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-[10px] uppercase font-black tracking-widest flex items-center gap-2">
            <Activity className="w-3 h-3 text-primary" /> Live Financial Intelligence Hub
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary px-4 py-1 font-black uppercase tracking-widest text-[10px]">
            Live Cloud Sync: {members?.length || 0} Records
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: `₹${stats.totalRevenue.toLocaleString()}`, icon: DollarSign, trend: "Cloud Active", color: "text-primary" },
          { label: "Avg Member Value", value: `₹${stats.avgValue.toLocaleString()}`, icon: Users, trend: "Dynamic", color: "text-sky-500" },
          { label: "Active Subscriptions", value: stats.activeCount, icon: CreditCard, trend: "Verified", color: "text-emerald-500" },
          { label: "Registry Size", value: members?.length || 0, icon: BarChart3, trend: "Persistent", color: "text-rose-500" },
        ].map((stat, i) => (
          <Card key={i} className="glass-card border-none hover:neon-border transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-white/5 rounded-xl">
                  <stat.icon className={cn("w-5 h-5", stat.color)} />
                </div>
                <div className="flex items-center gap-1 text-[10px] font-black text-emerald-500">
                  <ArrowUpRight className="w-3 h-3" /> {stat.trend}
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{stat.label}</p>
              <h4 className="text-2xl font-black mt-1">{stat.value}</h4>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-card border-none bg-black/20">
          <CardHeader>
            <CardTitle className="text-sm font-headline font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-primary" /> Revenue Velocity Architecture
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[350px] pt-4">
            <ChartContainer config={chartConfig} className="h-full w-full">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="month" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={(val) => `₹${val/1000}k`} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-1 glass-card border-none">
          <CardHeader>
            <CardTitle className="text-sm font-headline font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <PieChartIcon className="w-4 h-4 text-primary" /> Live Plan Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] flex flex-col justify-center">
            {stats.distribution.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={stats.distribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={8}
                      dataKey="value"
                    >
                      {stats.distribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <ChartTooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-6 space-y-3">
                  {stats.distribution.map((plan, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: plan.color }} />
                        <span className="text-[10px] font-black uppercase text-muted-foreground">{plan.name}</span>
                      </div>
                      <span className="text-xs font-black">{plan.value}%</span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-20 opacity-50">
                <p className="text-[10px] font-black uppercase tracking-widest">No Enrollment Data</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
