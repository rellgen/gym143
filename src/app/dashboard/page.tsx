
"use client";

import { useEffect, useState } from "react";
import { 
  User, 
  ShieldCheck, 
  ShieldAlert,
  Calendar,
  Zap,
  TrendingUp,
  Clock,
  Dumbbell
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const [userData, setUserData] = useState<any>(null);
  const [status, setStatus] = useState<"Active" | "Expired">("Active");

  useEffect(() => {
    const session = localStorage.getItem('user_session');
    if (session) {
      const parsed = JSON.parse(session);
      setUserData(parsed);
      
      // Real-time Status Check
      const expiry = new Date(parsed.expiryDate);
      const today = new Date();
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
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase italic">
            MEMBER <span className="text-primary">DASHBOARD</span>
          </h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            Status overview for <span className="text-foreground font-bold">{userData.userName}</span>
          </p>
        </div>
        <div>
          <Badge 
            className={cn(
              "px-6 py-2 text-xs font-black uppercase tracking-widest",
              status === "Active" 
                ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.3)]" 
                : "bg-rose-500/10 text-rose-500 border-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.3)]"
            )}
            variant="outline"
          >
            {status === "Active" ? <ShieldCheck className="w-4 h-4 mr-2" /> : <ShieldAlert className="w-4 h-4 mr-2" />}
            {status}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Core Info Cards */}
        <div className="grid grid-cols-1 gap-4">
          <Card className="glass-card border-none hover:neon-border transition-all duration-300">
            <CardContent className="p-8 flex items-center gap-6">
              <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20">
                <User className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1">Member Name</p>
                <h3 className="text-2xl font-black">{userData.userName}</h3>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none hover:neon-border transition-all duration-300">
            <CardContent className="p-8 flex items-center gap-6">
              <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1">Membership Plan</p>
                <h3 className="text-2xl font-black text-primary italic uppercase">{userData.membershipPlan}</h3>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none hover:neon-border transition-all duration-300">
            <CardContent className="p-8 flex items-center gap-6">
              <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1">Expiry Date</p>
                <h3 className="text-2xl font-black">{userData.expiryDate}</h3>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Status Callout Card */}
        <Card className={cn(
          "glass-card border-none flex flex-col justify-center items-center text-center p-12 relative overflow-hidden",
          status === "Active" ? "bg-emerald-500/5" : "bg-rose-500/5"
        )}>
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Dumbbell className="w-48 h-48 text-primary" />
          </div>
          <div className={cn(
            "p-6 rounded-full border-2 mb-6 shadow-2xl animate-pulse",
            status === "Active" ? "border-emerald-500/20 text-emerald-500" : "border-rose-500/20 text-rose-500"
          )}>
            {status === "Active" ? <ShieldCheck className="w-16 h-16" /> : <ShieldAlert className="w-16 h-16" />}
          </div>
          <h3 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
            {status === "Active" ? "Identity Verified" : "Access Revoked"}
          </h3>
          <p className="text-muted-foreground max-w-xs">
            {status === "Active" 
              ? "Your elite membership is active. Welcome back to the floor." 
              : "Your membership plan has reached its limit. Please renew at the HQ desk."}
          </p>
        </Card>
      </div>

      {/* Grid of Coming Soon features */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 opacity-70 pt-8">
        {[
          { label: "Workout Routine", icon: Dumbbell, desc: "Personal architecture" },
          { label: "Attendance History", icon: Clock, desc: "Track every session" },
          { label: "Payment Registry", icon: TrendingUp, desc: "Invoices & Renewals" },
        ].map((feat, idx) => (
          <Card key={idx} className="glass-card border-dashed border-white/20 hover:border-primary/50 transition-all cursor-not-allowed group">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="p-3 bg-white/5 rounded-2xl mb-4 group-hover:bg-primary/10 transition-colors">
                <feat.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{feat.label}</p>
              <p className="text-[9px] text-muted-foreground/60 mt-1 uppercase font-bold tracking-tighter">Module Initializing</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
