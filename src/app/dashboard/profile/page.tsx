
"use client";

import { useState, useEffect } from "react";
import { 
  User, 
  Phone, 
  Calendar, 
  ShieldCheck, 
  Save, 
  Loader2,
  Smartphone,
  Fingerprint,
  Zap
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function ProfileSettingsPage() {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [user, setUser] = useState<{
    id: string;
    userName: string;
    phone: string;
    age: string;
    membershipPlan: string;
    expiryDate: string;
  } | null>(null);

  useEffect(() => {
    const sessionStr = localStorage.getItem('user_session');
    if (sessionStr) {
      setUser(JSON.parse(sessionStr));
    }
  }, []);

  const handleSave = () => {
    if (!user) return;
    setIsSaving(true);

    // Simulate Cloud Sync
    setTimeout(() => {
      localStorage.setItem('user_session', JSON.stringify(user));
      setIsSaving(false);
      toast({
        title: "IDENTITY UPDATED",
        description: "Your profile has been synchronized with the HQ Registry.",
        className: "bg-primary text-primary-foreground font-black uppercase italic",
      });
    }, 1000);
  };

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <p className="text-[10px] font-black uppercase tracking-widest text-primary">Accessing Identity Node...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase italic text-neon">
            Identity <span className="text-primary">Config</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-[10px] uppercase font-black tracking-widest flex items-center gap-2">
            <Fingerprint className="w-3 h-3 text-primary" /> Personal Access Parameters
          </p>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="gradient-button gap-2 px-8 h-12 rounded-2xl">
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Update Registry
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="glass-card border-none rounded-[2rem]">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-sm font-headline font-black flex items-center gap-2 uppercase tracking-widest text-primary">
                <User className="w-4 h-4" /> Core Profile
              </CardTitle>
              <CardDescription className="text-[10px] uppercase font-bold tracking-widest">Verification Information</CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-black text-muted-foreground ml-1">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
                    <Input 
                      value={user.userName}
                      onChange={(e) => setUser({...user, userName: e.target.value})}
                      className="bg-black/20 border-white/10 pl-10 h-12 font-black uppercase text-xs"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-black text-muted-foreground ml-1">Age (Years)</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
                    <Input 
                      type="number"
                      value={user.age}
                      onChange={(e) => setUser({...user, age: e.target.value})}
                      className="bg-black/20 border-white/10 pl-10 h-12 font-black text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-black text-muted-foreground ml-1">Contact Network</Label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
                  <Input 
                    value={user.phone}
                    onChange={(e) => setUser({...user, phone: e.target.value})}
                    className="bg-black/20 border-white/10 pl-10 h-12 font-black text-xs"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none rounded-[2rem] bg-rose-500/5">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-sm font-headline font-black flex items-center gap-2 uppercase tracking-widest text-rose-500">
                Security Zones
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-4 leading-relaxed">
                Updating your identity requires a secure connection to the HQ Registry. Any discrepancies in phone numbers may require manual verification at the front desk.
              </p>
              <Button variant="ghost" className="text-rose-500 hover:bg-rose-500/10 h-12 rounded-xl w-full font-black uppercase text-[10px]">
                Request Identity Purge
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-card border-none rounded-[2rem] bg-primary/5 border border-primary/20">
            <CardHeader className="p-8 pb-4">
              <CardTitle className="text-sm font-headline font-black flex items-center gap-2 uppercase tracking-widest text-primary">
                <Zap className="w-4 h-4" /> Membership Status
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-muted-foreground">Current Architecture</p>
                <h4 className="text-2xl font-black italic uppercase text-primary tracking-tighter">{user.membershipPlan}</h4>
              </div>
              
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase text-muted-foreground">Expiry Protocol</p>
                <h4 className="text-xl font-black italic uppercase tracking-tighter">{user.expiryDate}</h4>
              </div>

              <div className="p-4 bg-black/20 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-500" />
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-black uppercase text-foreground">Cloud Verified</p>
                    <p className="text-[8px] font-bold text-muted-foreground uppercase">Identity synchronized with Global Registry</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none rounded-[2rem] overflow-hidden group">
            <div className="aspect-square relative">
              <img 
                src={`https://picsum.photos/seed/${user.id}/600/600`} 
                alt="Profile" 
                className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
              <div className="absolute bottom-6 left-6">
                <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Authenticated As</p>
                <h3 className="text-xl font-black italic uppercase tracking-tighter">{user.userName}</h3>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
