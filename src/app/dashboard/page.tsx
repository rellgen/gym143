
"use client";

import { useEffect, useState } from "react";
import { 
  User, 
  ShieldCheck, 
  ShieldAlert,
  Calendar,
  Zap,
  Dumbbell,
  Phone,
  Smartphone
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const [memberData, setMemberData] = useState<{
    name: string;
    plan: string;
    expiry: string;
    phone: string;
    age?: string;
  } | null>(null);
  const [status, setStatus] = useState<"Active" | "Expired">("Active");

  useEffect(() => {
    // Retrieval from standardized session
    const sessionStr = localStorage.getItem('user_session');
    
    if (sessionStr) {
      const session = JSON.parse(sessionStr);
      setMemberData({
        name: session.userName,
        expiry: session.expiryDate,
        plan: session.membershipPlan || "Standard",
        phone: session.phone || "N/A",
        age: session.age || "N/A"
      });
      
      const expiryDate = new Date(session.expiryDate);
      const today = new Date();
      setStatus(expiryDate > today ? "Active" : "Expired");
    }
  }, []);

  if (!memberData) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center animate-pulse">
        <Dumbbell className="w-16 h-16 text-primary mx-auto mb-6 animate-bounce" />
        <p className="text-[10px] font-black uppercase tracking-widest text-primary">Synchronizing Cloud Engine...</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-5xl font-headline font-black text-foreground tracking-tighter uppercase italic">
            IDENTITY <span className="text-primary">HUB</span>
          </h1>
          <p className="text-muted-foreground mt-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
            Cloud Verified • <span className="text-foreground">{memberData.name}</span>
          </p>
        </div>
        <div>
          <Badge 
            className={cn(
              "px-8 py-3 text-xs font-black uppercase tracking-widest rounded-2xl",
              status === "Active" 
                ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.3)]" 
                : "bg-rose-500/10 text-rose-500 border-rose-500/20 shadow-[0_0_30px_rgba(244,63,94,0.3)]"
            )}
            variant="outline"
          >
            {status === "Active" ? <ShieldCheck className="w-4 h-4 mr-2" /> : <ShieldAlert className="w-4 h-4 mr-2" />}
            {status} ACCESS
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="grid grid-cols-1 gap-6">
          <Card className="glass-card border-none hover:neon-border transition-all duration-500 rounded-[2rem]">
            <CardContent className="p-10 flex items-center gap-8">
              <div className="p-5 bg-primary/10 rounded-3xl border border-primary/20 shadow-xl">
                <User className="w-10 h-10 text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1.5 opacity-60">Member Identity</p>
                <h3 className="text-3xl font-black italic uppercase tracking-tighter">{memberData.name}</h3>
                <p className="text-[10px] text-primary font-black uppercase tracking-widest mt-1">Age: {memberData.age} Years</p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none hover:neon-border transition-all duration-500 rounded-[2rem]">
            <CardContent className="p-10 flex items-center gap-8">
              <div className="p-5 bg-primary/10 rounded-3xl border border-primary/20 shadow-xl">
                <Smartphone className="w-10 h-10 text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1.5 opacity-60">Contact Network</p>
                <h3 className="text-3xl font-black italic uppercase tracking-tighter">{memberData.phone}</h3>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none hover:neon-border transition-all duration-500 rounded-[2rem]">
            <CardContent className="p-10 flex items-center gap-8">
              <div className="p-5 bg-primary/10 rounded-3xl border border-primary/20 shadow-xl">
                <Zap className="w-10 h-10 text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1.5 opacity-60">Membership Architecture</p>
                <h3 className="text-3xl font-black text-primary italic uppercase tracking-tighter">{memberData.plan}</h3>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none hover:neon-border transition-all duration-500 rounded-[2rem]">
            <CardContent className="p-10 flex items-center gap-8">
              <div className="p-5 bg-primary/10 rounded-3xl border border-primary/20 shadow-xl">
                <Calendar className="w-10 h-10 text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1.5 opacity-60">Cloud Expiry Timeline</p>
                <h3 className="text-3xl font-black italic uppercase tracking-tighter">{memberData.expiry}</h3>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className={cn(
          "glass-card border-none flex flex-col justify-center items-center text-center p-16 relative overflow-hidden rounded-[3rem] transition-all duration-700",
          status === "Active" ? "bg-emerald-500/5 shadow-[0_0_50px_rgba(16,185,129,0.05)]" : "bg-rose-500/5 shadow-[0_0_50px_rgba(244,63,94,0.05)]"
        )}>
          <div className="absolute top-0 right-0 p-12 opacity-5">
            <Dumbbell className="w-64 h-64 text-primary" />
          </div>
          <div className={cn(
            "p-10 rounded-full border-4 mb-10 shadow-3xl animate-pulse transition-all duration-700",
            status === "Active" ? "border-emerald-500/20 text-emerald-500 shadow-[0_0_50px_rgba(16,185,129,0.2)]" : "border-rose-500/20 text-rose-500 shadow-[0_0_50px_rgba(244,63,94,0.2)]"
          )}>
            {status === "Active" ? <ShieldCheck className="w-24 h-24" /> : <ShieldAlert className="w-24 h-24" />}
          </div>
          <h3 className="text-5xl font-black uppercase italic tracking-tighter mb-4">
            {status === "Active" ? "GATE AUTHORIZED" : "GATE BLOCKED"}
          </h3>
          <p className="text-muted-foreground max-w-sm text-sm font-bold uppercase tracking-widest opacity-80 leading-relaxed">
            {status === "Active" 
              ? "YOUR CLOUD SECURITY TOKEN IS VALID. ENTRY PERMITTED FOR THE CURRENT SESSION." 
              : "TOKEN EXPIRED. CLOUD AUTHENTICATION FAILED. PLEASE VISIT ARCHITECT HQ FOR RENEWAL."}
          </p>
        </Card>
      </div>
    </div>
  );
}
