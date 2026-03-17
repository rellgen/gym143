
"use client";

import { useState } from "react";
import { 
  Plus, 
  Check, 
  Edit2, 
  Trash2, 
  Clock, 
  Zap,
  ShoppingCart
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const initialPlans = [
  { id: 1, name: "Elite Monthly", price: 1499, duration: "30 Days", benefits: ["24/7 Access", "1 Free Trainer Session", "Locker Room Access"], popular: false },
  { id: 2, name: "Sprint 3-Month", price: 3999, duration: "90 Days", benefits: ["Priority Booking", "Nutrition Guide", "Pool Access"], popular: true },
  { id: 3, name: "Immortal Yearly", price: 10999, duration: "365 Days", benefits: ["VIP Lounge", "Unlimited Training", "Free Supplements"], popular: false },
];

export default function PlansManagementPage() {
  const [plans, setPlans] = useState(initialPlans);
  const [isAdding, setIsAdding] = useState(false);
  const [newPlan, setNewPlan] = useState({
    name: "",
    price: "",
    duration: "",
    benefits: ""
  });

  const handleAddPlan = () => {
    const planToAdd = {
      id: plans.length + 1,
      name: newPlan.name,
      price: Number(newPlan.price),
      duration: `${newPlan.duration} Days`,
      benefits: newPlan.benefits.split('\n').filter(b => b.trim() !== ""),
      popular: false
    };
    setPlans([...plans, planToAdd]);
    setIsAdding(false);
    setNewPlan({ name: "", price: "", duration: "", benefits: "" });
  };

  const handleDeletePlan = (id: number) => {
    setPlans(plans.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase italic">
            Membership <span className="text-primary">Architecture</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-[10px] uppercase font-black tracking-widest">Configure Tier Pricing & Permissions</p>
        </div>
        
        <Dialog open={isAdding} onOpenChange={setIsAdding}>
          <DialogTrigger asChild>
            <Button className="gradient-button gap-2">
              <Plus className="w-4 h-4" /> Create New Plan
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-white/10">
            <DialogHeader>
              <DialogTitle>New Membership Tier</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Plan Name</Label>
                <Input 
                  placeholder="e.g. Platinum Access" 
                  className="bg-white/5 border-white/10"
                  value={newPlan.name}
                  onChange={(e) => setNewPlan({...newPlan, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Price ($)</Label>
                  <Input 
                    type="number" 
                    placeholder="199" 
                    className="bg-white/5 border-white/10" 
                    value={newPlan.price}
                    onChange={(e) => setNewPlan({...newPlan, price: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Duration (Days)</Label>
                  <Input 
                    type="number" 
                    placeholder="30" 
                    className="bg-white/5 border-white/10"
                    value={newPlan.duration}
                    onChange={(e) => setNewPlan({...newPlan, duration: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Benefits (One per line)</Label>
                <Textarea 
                  placeholder="24/7 Access&#10;Free Coaching" 
                  className="bg-white/5 border-white/10 min-h-[100px]" 
                  value={newPlan.benefits}
                  onChange={(e) => setNewPlan({...newPlan, benefits: e.target.value})}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
              <Button className="gradient-button" onClick={handleAddPlan}>Deploy Plan</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card key={plan.id} className={cn(
            "glass-card border-none relative overflow-hidden group hover:neon-border transition-all duration-500",
            plan.popular ? "bg-primary/10 border-primary/20" : ""
          )}>
            {plan.popular && (
              <div className="absolute top-0 right-0">
                <div className="bg-primary text-primary-foreground text-[8px] font-black uppercase px-3 py-1 rotate-45 translate-x-3 translate-y-1 shadow-2xl">
                  Popular
                </div>
              </div>
            )}
            <CardHeader>
              <CardTitle className="text-xl font-black italic uppercase text-foreground group-hover:text-primary transition-colors">
                {plan.name}
              </CardTitle>
              <CardDescription className="flex items-center gap-2 text-primary font-bold">
                <Clock className="w-3 h-3" /> {plan.duration}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black">₹{plan.price}</span>
                <span className="text-[10px] text-muted-foreground uppercase font-bold">/ Access Term</span>
              </div>
              
              <ul className="space-y-2">
                {plan.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2 text-[11px] text-muted-foreground">
                    <Check className="w-3 h-3 text-primary mt-0.5 shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="pt-4 space-y-3">
                <Button className="w-full gradient-button gap-2 shadow-lg h-12">
                  <ShoppingCart className="w-4 h-4" /> BUY NOW
                </Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" className="h-8 text-[10px] font-black uppercase border-white/5 hover:bg-white/5">
                    <Edit2 className="w-3 h-3 mr-2" /> Edit
                  </Button>
                  <Button 
                    variant="outline" 
                    className="h-8 text-[10px] font-black uppercase border-white/5 hover:bg-rose-500/10 hover:text-rose-500"
                    onClick={() => handleDeletePlan(plan.id)}
                  >
                    <Trash2 className="w-3 h-3 mr-2" /> Kill
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card border-none bg-primary/5">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-lg font-black uppercase italic tracking-tighter">Architecture <span className="text-primary">Stats</span></CardTitle>
            <CardDescription className="text-[10px] font-bold uppercase tracking-widest">Plan distribution across active users</CardDescription>
          </div>
          <Zap className="w-6 h-6 text-primary opacity-50" />
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: "Elite Share", val: "42%", color: "bg-primary" },
              { label: "Sprint Share", val: "38%", color: "bg-emerald-500" },
              { label: "Immortal Share", val: "20%", color: "bg-sky-500" },
            ].map((s, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                  <span>{s.label}</span>
                  <span className="text-primary">{s.val}</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full", s.color)} style={{ width: s.val }}></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
