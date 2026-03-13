
"use client";

import { CalendarCheck, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AttendancePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center">
      <div className="p-6 bg-primary/10 rounded-full border border-primary/20 shadow-[0_0_30px_rgba(134,204,36,0.1)]">
        <CalendarCheck className="w-16 h-16 text-primary" />
      </div>
      <div className="space-y-2">
        <h1 className="text-4xl font-black uppercase italic tracking-tighter">Entry <span className="text-primary">Logs</span></h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Historical check-in data and streak analytics are coming soon to your personal profile.
        </p>
      </div>
      <Card className="glass-card border-none bg-white/5 p-8 max-w-sm">
        <CardContent className="p-0 space-y-4">
          <div className="flex items-center gap-3 text-sm font-bold text-muted-foreground opacity-50">
            <Lock className="w-4 h-4" /> Module Initializing
          </div>
          <Button variant="outline" className="w-full border-primary/30 text-primary uppercase font-black text-xs hover:bg-primary/10">Back to Dashboard</Button>
        </CardContent>
      </Card>
    </div>
  );
}
