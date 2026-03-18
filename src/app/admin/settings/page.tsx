
"use client";

import { useState, useEffect } from "react";
import { 
  Settings, 
  ShieldCheck, 
  CreditCard, 
  Palette, 
  Database,
  Lock,
  Zap,
  Save,
  Key,
  Loader2,
  RefreshCw,
  Eye,
  EyeOff
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc, setDoc } from "firebase/firestore";

export default function SettingsPage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const [isSaving, setIsSaving] = useState(false);
  const [showSecret, setShowSecret] = useState(false);

  // Memoize the settings document reference
  const settingsRef = useMemoFirebase(() => doc(firestore, "settings", "global"), [firestore]);
  const { data: cloudSettings, isLoading: isSettingsLoading } = useDoc(settingsRef);

  // Local state for form fields
  const [settings, setSettings] = useState({
    razorpayKeyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "",
    razorpaySecret: "",
    brandName: "GYM FORCE",
    primaryColor: "#86CC24",
    autoKeyRotation: true,
    ipRestriction: false,
    auditLogging: true
  });

  // Sync cloud data to local state when loaded
  useEffect(() => {
    if (cloudSettings) {
      setSettings({
        razorpayKeyId: cloudSettings.razorpayKeyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "",
        razorpaySecret: cloudSettings.razorpaySecret || "",
        brandName: cloudSettings.brandName || "GYM FORCE",
        primaryColor: cloudSettings.primaryColor || "#86CC24",
        autoKeyRotation: cloudSettings.autoKeyRotation ?? true,
        ipRestriction: cloudSettings.ipRestriction ?? false,
        auditLogging: cloudSettings.auditLogging ?? true
      });
    }
  }, [cloudSettings]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await setDoc(settingsRef, {
        ...settings,
        updatedAt: new Date().toISOString()
      }, { merge: true });

      toast({
        title: "SYSTEM UPDATED",
        description: "Configuration deployed to global cloud registry.",
        className: "bg-primary text-primary-foreground font-black uppercase italic",
      });
    } catch (e) {
      toast({
        variant: "destructive",
        title: "SYNC ERROR",
        description: "Failed to broadcast settings to cloud nodes.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isSettingsLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <p className="text-[10px] font-black uppercase tracking-widest text-primary">Accessing Secure Config...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase italic text-neon">
            System <span className="text-primary">Config</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-[10px] uppercase font-black tracking-widest flex items-center gap-2">
            <Settings className="w-3 h-3 text-primary" /> HQ Operational Parameters
          </p>
        </div>
        <div className="flex gap-4">
           <Button 
            variant="outline" 
            className="border-white/10 hover:bg-white/5 font-black uppercase text-[10px]"
            onClick={() => window.location.reload()}
          >
            <RefreshCw className="w-3 h-3 mr-2" /> Sync Node
          </Button>
          <Button onClick={handleSave} disabled={isSaving} className="gradient-button gap-2 px-8">
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Deploy Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="text-sm font-headline font-black flex items-center gap-2 uppercase tracking-widest text-primary">
                <CreditCard className="w-4 h-4" /> Gateway Protocol (Razorpay)
              </CardTitle>
              <CardDescription className="text-[10px] uppercase font-bold tracking-widest">Global Payment Authentication</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-black text-muted-foreground">Key ID (Public)</Label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
                  <Input 
                    placeholder="rzp_live_..." 
                    className="bg-black/20 border-white/10 pl-10 font-mono text-primary"
                    value={settings.razorpayKeyId}
                    onChange={(e) => setSettings({...settings, razorpayKeyId: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-black text-muted-foreground">Key Secret (Private)</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
                  <Input 
                    type={showSecret ? "text" : "password"}
                    placeholder="••••••••••••" 
                    className="bg-black/20 border-white/10 pl-10 pr-10 font-mono"
                    value={settings.razorpaySecret}
                    onChange={(e) => setSettings({...settings, razorpaySecret: e.target.value})}
                  />
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 hover:bg-white/5"
                    onClick={() => setShowSecret(!showSecret)}
                  >
                    {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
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
                { id: "autoKeyRotation", label: "Automatic Key Rotation", desc: "Regenerate member keys every 90 days" },
                { id: "ipRestriction", label: "IP Restriction", desc: "Limit HQ access to authorized subnetworks" },
                { id: "auditLogging", label: "Audit Logging", desc: "Track all administrative database mutations" },
              ].map((setting) => (
                <div key={setting.id} className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="text-xs font-black uppercase text-foreground">{setting.label}</p>
                    <p className="text-[10px] text-muted-foreground">{setting.desc}</p>
                  </div>
                  <Switch 
                    checked={(settings as any)[setting.id]} 
                    onCheckedChange={(val) => setSettings({...settings, [setting.id]: val})} 
                  />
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
                <Input 
                  value={settings.brandName} 
                  onChange={(e) => setSettings({...settings, brandName: e.target.value})}
                  className="bg-black/20 border-white/10 uppercase font-black" 
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] uppercase font-black text-muted-foreground">Primary Accent Color</Label>
                <div className="flex gap-3">
                  <div 
                    className="w-10 h-10 rounded-xl shadow-lg border border-white/10" 
                    style={{ backgroundColor: settings.primaryColor }} 
                  />
                  <Input 
                    value={settings.primaryColor} 
                    onChange={(e) => setSettings({...settings, primaryColor: e.target.value})}
                    className="bg-black/20 border-white/10" 
                  />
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
                    <span className="text-[10px] font-bold text-muted-foreground">Live & Synchronized</span>
                  </div>
                </div>
              </div>
              <p className="text-[9px] text-muted-foreground uppercase font-black tracking-widest leading-relaxed">
                Settings saved here override .env defaults for all cloud-connected client modules.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
