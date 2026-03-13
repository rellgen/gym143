
"use client";

import { useEffect, useState } from "react";
import { 
  User, 
  Dumbbell, 
  Calendar, 
  Zap,
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ChevronRight,
  TrendingUp,
  MapPin,
  ShieldCheck,
  ShieldAlert
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const [userData, setUserData] = useState<any>(null);
  const [daysLeft, setDaysLeft] = useState(0);
  const [status, setStatus] = useState<"Active" | "Expired">("Active");

  useEffect(() => {
    const session = localStorage.getItem('user_session');
    if (session) {
      const parsed = JSON.parse(session);
      setUserData(parsed);
      
      // Calculate days left
      const expiry = new Date(parsed.expiryDate);
      const today = new Date();
      const diff = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      setDaysLeft(diff);
      
      // Status Check
      if (expiry > today) {
        setStatus("Active");
      } else {
        setStatus("Expired");
      }
    }
  }, []);

  if (!userData) return null;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase">
            MEMBER <span className="text-primary italic">DASHBOARD</span>
          </h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            Welcome back, <span className="text-foreground font-bold">{userData.userName}</span>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge 
            className={cn(
              "px-4 py-1.5 text-xs font-black uppercase tracking-widest",
              status === "Active" 
                ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.2)]" 
                : "bg-rose-500/10 text-rose-500 border-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.2)]"
            )}
            variant="outline"
          >
            {status === "Active" ? <ShieldCheck className="w-3 h-3 mr-2" /> : <ShieldAlert className="w-3 h-3 mr-2" />}
            Status: {status}
          </Badge>
        </div>
      </div>

      {/* Core Membership Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="glass-card border-none hover:neon-border transition-all duration-300">
          <CardContent className="p-6">
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-2">Member Name</p>
            <h3 className="text-xl font-black truncate">{userData.userName}</h3>
          </CardContent>
        </Card>
        
        <Card className="glass-card border-none hover:neon-border transition-all duration-300">
          <CardContent className="p-6">
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-2">Membership Plan</p>
            <h3 className="text-xl font-black text-primary italic">{userData.membershipPlan}</h3>
          </CardContent>
        </Card>

        <Card className="glass-card border-none hover:neon-border transition-all duration-300">
          <CardContent className="p-6">
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-2">Expiry Date</p>
            <h3 className="text-xl font-black">{userData.expiryDate}</h3>
          </CardContent>
        </Card>

        <Card className="glass-card border-none hover:neon-border transition-all duration-300">
          <CardContent className="p-6">
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-2">Days Remaining</p>
            <h3 className={cn("text-xl font-black", daysLeft < 30 ? "text-rose-500" : "text-primary")}>
              {daysLeft > 0 ? `${daysLeft} Days` : "Expired"}
            </h3>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual Progress */}
        <Card className="lg:col-span-2 glass-card border-none overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Zap className="w-48 h-48 text-primary" />
          </div>
          <CardHeader>
            <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground font-bold italic">Plan Usage Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span>Validity Completion</span>
                <span className={cn(daysLeft < 30 ? "text-rose-500" : "text-primary")}>
                  {Math.max(0, Math.min(100, Math.round((1 - daysLeft/365) * 100)))}% Consumed
                </span>
              </div>
              <Progress value={Math.max(0, Math.min(100, (1 - daysLeft/365) * 100))} className="h-3 bg-white/5" />
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-black">Joined On</p>
                <p className="font-bold">{userData.joinDate || "N/A"}</p>
              </div>
              <Button variant="ghost" className="text-primary hover:bg-primary/10 text-xs font-black uppercase">
                Download Receipt
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Future Features Callout */}
        <Card className="glass-card border-none bg-primary/5 border border-primary/20 flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="text-sm uppercase tracking-widest text-primary font-black italic">Next Session Brief</CardTitle>
            <h3 className="text-2xl font-black mt-2">PULL DAY: BACK & BI</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-xs text-muted-foreground italic">Your workout plan is ready. Click below to begin your tracking session.</p>
            <Button className="w-full gradient-button group h-12">
              Start Workout <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Grid of Coming Soon features */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 opacity-70">
        {[
          { label: "Attendance History", icon: Clock, desc: "Track every session" },
          { label: "Payment Registry", icon: TrendingUp, desc: "Invoices & Renewals" },
          { label: "Progress Tracker", icon: Dumbbell, desc: "Visual weight logs" },
        ].map((feat, idx) => (
          <Card key={idx} className="glass-card border-dashed border-white/20 hover:border-primary/50 transition-all">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className="p-2 bg-white/5 rounded-xl mb-3">
                <feat.icon className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{feat.label}</p>
              <p className="text-[9px] text-muted-foreground/60 mt-0.5">{feat.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
