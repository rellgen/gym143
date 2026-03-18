
"use client";

import { useEffect, useState } from "react";
import { 
  ShieldCheck, 
  ShieldAlert, 
  Clock, 
  Zap, 
  Check, 
  ArrowRight,
  Loader2,
  Lock,
  Calendar
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

const PLAN_FEATURES: Record<string, string[]> = {
  "Elite Monthly": ["24/7 Access", "1 Free Trainer Session", "Locker Room Access", "Basic Gym Equipment"],
  "Sprint 3-Month": ["Priority Booking", "Nutrition Guide", "Pool Access", "All Elite Features", "Guest Passes (2/mo)"],
  "Immortal Yearly": ["VIP Lounge", "Unlimited Training", "Free Supplements", "All Sprint Features", "Personal Locker", "Spa Access"],
  "Standard": ["Basic Access", "Locker Room Access"]
};

export default function MembershipPage() {
  const [memberData, setMemberData] = useState<{
    name: string;
    membershipPlan: string;
    expiryDate: string;
  } | null>(null);
  const [status, setStatus] = useState<"Active" | "Expired">("Active");

  useEffect(() => {
    const sessionStr = localStorage.getItem('user_session');
    if (sessionStr) {
      const session = JSON.parse(sessionStr);
      setMemberData({
        name: session.userName,
        membershipPlan: session.membershipPlan || "Standard",
        expiryDate: session.expiryDate,
      });
      
      const expiryDate = new Date(session.expiryDate);
      const today = new Date();
      setStatus(expiryDate > today ? "Active" : "Expired");
    }
  }, []);

  if (!memberData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <p className="text-[10px] font-black uppercase tracking-widest text-primary">Synchronizing Subscription Node...</p>
      </div>
    );
  }

  const features = PLAN_FEATURES[memberData.membershipPlan] || PLAN_FEATURES["Standard"];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase italic text-neon">
            Subscription <span className="text-primary">Architecture</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-[10px] uppercase font-black tracking-widest flex items-center gap-2">
            <Lock className="w-3 h-3 text-primary" /> Encrypted Membership Registry
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge 
            className={cn(
              "px-6 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl",
              status === "Active" 
                ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.2)]" 
                : "bg-rose-500/10 text-rose-500 border-rose-500/20 shadow-[0_0_20px_rgba(244,63,94,0.2)]"
            )}
            variant="outline"
          >
            {status === "Active" ? <ShieldCheck className="w-3.5 h-3.5 mr-2" /> : <ShieldAlert className="w-3.5 h-3.5 mr-2" />}
            {status} Access Status
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-card border-none rounded-[2rem] overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <Zap className="w-32 h-32 text-primary" />
            </div>
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-sm font-headline font-black flex items-center gap-2 uppercase tracking-widest text-primary">
                <Zap className="w-4 h-4" /> Active Protocol: {memberData.membershipPlan}
              </CardTitle>
              <CardDescription className="text-[10px] uppercase font-bold tracking-widest">Authorized Plan Privileges</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-8">
              <div className="grid grid-cols-2 gap-6 mt-4">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1 opacity-60">Registry Name</p>
                  <p className="text-xl font-black italic uppercase tracking-tighter text-foreground">{memberData.name}</p>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1 opacity-60">Expiry Protocol</p>
                  <p className="text-xl font-black italic uppercase tracking-tighter text-primary flex items-center gap-2">
                    <Calendar className="w-5 h-5" /> {memberData.expiryDate}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Plan Features Manifest</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-black/20 rounded-xl border border-white/5 group-hover:border-primary/20 transition-all">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                        <Check className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <span className="text-xs font-bold text-foreground uppercase tracking-tight">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none rounded-[2rem] bg-primary/5 border border-primary/10">
            <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <h3 className="text-xl font-black uppercase italic tracking-tighter">Upgrade Your Architecture</h3>
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Unlock elite tiers and VIP supplements</p>
              </div>
              <Button asChild className="gradient-button px-10 h-14 rounded-2xl shadow-xl">
                <Link href="/dashboard/payments">
                  GO TO PAYMENT REGISTRY <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-card border-none rounded-[2rem] p-8 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 opacity-10">
              <Clock className="w-16 h-16 text-primary" />
            </div>
            <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-6">Timeline Analysis</p>
            <div className="w-32 h-32 rounded-full border-4 border-primary/20 flex items-center justify-center mx-auto mb-6 relative">
              <div className="absolute inset-0 border-4 border-primary rounded-full animate-pulse opacity-20" />
              <div className="text-center">
                <span className="text-3xl font-black text-primary italic">LIVE</span>
              </div>
            </div>
            <h4 className="text-lg font-black uppercase italic tracking-tighter mb-2">Registry Pulse</h4>
            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest leading-relaxed">
              Your security token is currently authorized across all gym force entry nodes.
            </p>
          </Card>

          <Card className="glass-card border-none rounded-[2rem] bg-black/40 overflow-hidden">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Historical Data</CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-4">
                  <div className="space-y-0.5">
                    <p className="text-xs font-black uppercase text-foreground">{memberData.membershipPlan}</p>
                    <p className="text-[9px] text-muted-foreground uppercase font-bold">Latest Renewal</p>
                  </div>
                  <Badge variant="outline" className="text-[9px] border-emerald-500/20 text-emerald-500 uppercase font-black">Verified</Badge>
                </div>
                <p className="text-[8px] text-muted-foreground uppercase italic font-black opacity-40">Previous transaction data is currently being archived.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
