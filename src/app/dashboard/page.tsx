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
  MapPin
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const [userData, setUserData] = useState<any>(null);
  const [daysLeft, setDaysLeft] = useState(0);

  useEffect(() => {
    const session = localStorage.getItem('user_session');
    if (session) {
      const parsed = JSON.parse(session);
      setUserData(parsed);
      
      // Calculate days left (mock calculation)
      const expiry = new Date(parsed.expiryDate);
      const today = new Date();
      const diff = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      setDaysLeft(diff);
    }
  }, []);

  if (!userData) return null;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight">
            HELLO, <span className="text-primary uppercase">{userData.userName}</span>
          </h1>
          <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <MapPin className="w-3 h-3 text-primary" /> Downtown Elite Facility • Active Now
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Daily Streak</p>
            <p className="text-xl font-bold text-primary">12 DAYS</p>
          </div>
          <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20">
            <TrendingUp className="w-6 h-6 text-primary" />
          </div>
        </div>
      </div>

      {/* Membership Status Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 glass-card border-none overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Zap className="w-48 h-48 text-primary" />
          </div>
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <Badge className="bg-primary/20 text-primary border-primary/30 py-1 px-3">
                {userData.membershipPlan} MEMBER
              </Badge>
              <span className="text-xs text-muted-foreground font-mono uppercase tracking-widest">UID: CF-09412</span>
            </div>
          </CardHeader>
          <CardContent className="pt-4 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Membership Expiry</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-4xl font-black">{daysLeft}</h3>
                  <span className="text-sm font-bold text-muted-foreground">DAYS REMAINING</span>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Expiry Date</p>
                <p className="text-xl font-bold flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  {userData.expiryDate}
                </p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
                <span>Progress to Renewal</span>
                <span className={cn(daysLeft < 30 ? "text-rose-500" : "text-primary")}>
                  {Math.round((1 - daysLeft/365) * 100)}% Used
                </span>
              </div>
              <Progress value={(1 - daysLeft/365) * 100} className="h-3 bg-white/5" />
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none bg-primary/5 border border-primary/20 flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="text-sm uppercase tracking-widest text-muted-foreground font-bold">Today's Workout</CardTitle>
            <h3 className="text-2xl font-black mt-2">CHEST & TRICEPS</h3>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 mb-6">
              {['Incline Bench Press', 'Cable Flyes', 'Dips (Weighted)', 'Tricep Pushdowns'].map((ex, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {ex}
                </li>
              ))}
            </ul>
            <Button className="w-full gradient-button group">
              Start Workout <ArrowUpRight className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Check-ins", value: "24", icon: CheckCircle2, sub: "This Month" },
          { label: "Avg Duration", value: "72m", icon: Clock, sub: "Per Session" },
          { label: "Class Count", value: "8", icon: Dumbbell, sub: "Yoga & HIIT" },
          { label: "Last Session", value: "Today", icon: User, sub: "06:15 AM" },
        ].map((stat, idx) => (
          <Card key={idx} className="glass-card border-none hover:neon-border transition-all duration-300">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className="p-2 bg-primary/10 rounded-xl mb-3">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{stat.label}</p>
              <h4 className="text-xl font-black mt-1">{stat.value}</h4>
              <p className="text-[9px] text-muted-foreground/60 mt-0.5">{stat.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Upcoming Classes */}
      <Card className="glass-card border-none">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-headline font-bold">Upcoming Classes</CardTitle>
          <Button variant="ghost" className="text-primary hover:bg-primary/10 text-xs font-bold">VIEW ALL</Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { time: "06:00 PM", name: "Heavy Bag HIIT", instructor: "Coach Mike", level: "Advanced" },
              { time: "07:30 PM", name: "Power Yoga", instructor: "Sarah J.", level: "Intermediate" },
            ].map((cls, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary">
                    {cls.time.split(' ')[0]}
                  </div>
                  <div>
                    <p className="font-bold text-foreground group-hover:text-primary transition-colors">{cls.name}</p>
                    <p className="text-xs text-muted-foreground">{cls.instructor} • {cls.level}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
