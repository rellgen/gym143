
"use client";

import { useEffect, useState } from "react";
import { 
  User, 
  ShieldCheck, 
  ShieldAlert,
  Calendar,
  Zap,
  Dumbbell,
  Phone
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
  } | null>(null);
  const [status, setStatus] = useState<"Active" | "Expired">("Active");

  useEffect(() => {
    // Persistent retrieval from session and plain storage
    const storedName = localStorage.getItem("memberName");
    const storedExpiry = localStorage.getItem("expiry");
    const storedPlan = localStorage.getItem("plan");
    
    // Also try full session object
    const sessionStr = localStorage.getItem('user_session');
    
    if (storedName && storedExpiry) {
      setMemberData({
        name: storedName,
        expiry: storedExpiry,
        plan: storedPlan || "Standard",
        phone: sessionStr ? JSON.parse(sessionStr).phone : "N/A"
      });
      
      const expiryDate = new Date(storedExpiry);
      const today = new Date();
      setStatus(expiryDate > today ? "Active" : "Expired");
    }
  }, []);

  if (!memberData) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center animate-pulse">
        <Dumbbell className="w-12 h-12 text-primary mx-auto mb-4 animate-bounce" />
        <p className="text-xs font-black uppercase tracking-widest text-primary">Loading Member Engine...</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase italic">
            MEMBER <span className="text-primary">DASHBOARD</span>
          </h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            Identity overview for <span className="text-foreground font-bold">{memberData.name}</span>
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
        <div className="grid grid-cols-1 gap-4">
          <Card className="glass-card border-none hover:neon-border transition-all duration-300">
            <CardContent className="p-8 flex items-center gap-6">
              <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20">
                <User className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1">Member Name</p>
                <h3 className="text-2xl font-black">{memberData.name}</h3>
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
                <h3 className="text-2xl font-black text-primary italic uppercase">{memberData.plan}</h3>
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
                <h3 className="text-2xl font-black">{memberData.expiry}</h3>
              </div>
            </CardContent>
          </Card>
        </div>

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
            {status === "Active" ? "Access Authorized" : "Access Denied"}
          </h3>
          <p className="text-muted-foreground max-w-xs">
            {status === "Active" 
              ? "Your gym access is verified and ready for the session." 
              : "Membership expired. Please visit the HQ to renew your key."}
          </p>
        </Card>
      </div>
    </div>
  );
}
