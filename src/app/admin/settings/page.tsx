
"use client";

import { 
  Settings, 
  ShieldCheck, 
  CreditCard, 
  Smartphone, 
  Palette, 
  Database,
  Lock,
  Zap,
  Save,
  Key
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Settings Deployed",
      description: "System configuration updated in the cloud.",
      className: "bg-primary text-primary-foreground font-black",
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase italic">
            System <span className="text-primary">Config</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-[10px] uppercase font-black tracking-widest flex items-center gap-2">
            <Settings className="w-3 h-3 text-primary" /> HQ Operational Parameters
          </p>
        </div>
        <Button onClick={handleSave} className="gradient-button gap-2 px-8">
          <Save className="w-4 h-4" /> Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="text-sm font-headline font-black flex items-center gap-2 uppercase tracking-widest text-primary">
                <CreditCard className="w-4 h-4" /> Gateway Protocol (Razorpay)
              </CardTitle>
              <CardDescription className="text-[10px] uppercase font-bold tracking-widest">Configure secure payment credentials</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-black text-muted-foreground">Key ID</Label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
                  <Input 
                    placeholder="rzp_live_..." 
                    className="bg-black/20 border-white/10 pl-10"
                    defaultValue={process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-black text-muted-foreground">Key Secret</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
                  <Input 
                    type="password"
                    placeholder="••••••••••••" 
                    className="bg-black/20 border-white/10 pl-10"
                    defaultValue="••••••••••••"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="text-sm font-headline font-black flex items-center gap-2 uppercase tracking-widest text-primary">
                <ShieldCheck className="w-4 h-4" /> Security Firewall
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { label: "Automatic Key Rotation", desc: "Regenerate member keys every 90 days", active: true },
                { label: "IP Restriction", desc: "Limit HQ access to authorized subnetworks", active: false },
                { label: "Audit Logging", desc: "Track all administrative database mutations", active: true },
              ].map((setting, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="text-xs font-black uppercase text-foreground">{setting.label}</p>
                    <p className="text-[10px] text-muted-foreground">{setting.desc}</p>
                  </div>
                  <Switch defaultChecked={setting.active} />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="text-sm font-headline font-black flex items-center gap-2 uppercase tracking-widest text-primary">
                <Palette className="w-4 h-4" /> Identity & Branding
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-black text-muted-foreground">Brand Name</Label>
                <Input defaultValue="GYM FORCE" className="bg-black/20 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-black text-muted-foreground">Primary Accent Color</Label>
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary shadow-[0_0_15px_rgba(134,204,36,0.5)]" />
                  <Input defaultValue="#86CC24" className="bg-black/20 border-white/10" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none bg-primary/5 border border-primary/20">
            <CardHeader>
              <CardTitle className="text-sm font-headline font-black flex items-center gap-2 uppercase tracking-widest text-primary">
                <Zap className="w-4 h-4" /> Cloud Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Database className="w-8 h-8 text-primary opacity-20" />
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase text-foreground">Firestore Registry</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-bold text-muted-foreground">Synchronized & Encrypted</span>
                  </div>
                </div>
              </div>
              <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-[10px] font-black uppercase">
                Flush Cache & Resync
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
