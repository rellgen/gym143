
"use client";

import { useEffect, useState } from "react";
import { 
  CalendarCheck, 
  Lock, 
  Clock, 
  Zap, 
  ShieldCheck,
  History,
  Loader2,
  CalendarDays
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { format } from "date-fns";

export default function AttendancePage() {
  const firestore = useFirestore();
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const sessionStr = localStorage.getItem('user_session');
    if (sessionStr) {
      const session = JSON.parse(sessionStr);
      setUserId(session.id);
    }
  }, []);

  // Fetch attendance records from the cloud registry
  const attendanceRef = useMemoFirebase(() => {
    if (!firestore || !userId) return null;
    return query(
      collection(firestore, "members", userId, "attendance"),
      orderBy("checkInTime", "desc")
    );
  }, [firestore, userId]);

  const { data: logs, isLoading } = useCollection(attendanceRef);

  if (!userId) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <p className="text-[10px] font-black uppercase tracking-widest text-primary">Accessing Entry Nodes...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase italic text-neon">
            Entry <span className="text-primary">Registry</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-[10px] uppercase font-black tracking-widest flex items-center gap-2">
            <History className="w-3 h-3 text-primary" /> Verified Check-In Manifest
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary px-6 py-2 font-black uppercase tracking-widest text-[10px]">
            <ShieldCheck className="w-3.5 h-3.5 mr-2" /> Live Node Sync
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Card className="lg:col-span-1 glass-card border-none bg-primary/5 border border-primary/20 rounded-[2rem] p-8 text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Zap className="w-24 h-24 text-primary" />
          </div>
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-primary/20">
            <CalendarCheck className="w-10 h-10 text-primary" />
          </div>
          <h4 className="text-2xl font-black uppercase italic tracking-tighter mb-1">{logs?.length || 0}</h4>
          <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Total Hub Accesses</p>
        </Card>

        <Card className="lg:col-span-3 glass-card border-none rounded-[2rem] overflow-hidden">
          <CardHeader className="bg-white/5 border-b border-white/5 p-8">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-black uppercase italic tracking-tighter">Access <span className="text-primary">History</span></CardTitle>
                <CardDescription className="text-[10px] font-bold uppercase tracking-widest mt-1">Sequential entry logs from the cloud registry</CardDescription>
              </div>
              <Clock className="w-6 h-6 text-primary opacity-20" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
              </div>
            ) : (
              <Table>
                <TableHeader className="bg-white/5">
                  <TableRow className="border-white/5 hover:bg-transparent">
                    <TableHead className="text-[10px] uppercase font-black text-muted-foreground pl-8 py-5">Access Timestamp</TableHead>
                    <TableHead className="text-[10px] uppercase font-black text-muted-foreground">Entry Date</TableHead>
                    <TableHead className="text-[10px] uppercase font-black text-muted-foreground">Status</TableHead>
                    <TableHead className="text-right text-[10px] uppercase font-black text-muted-foreground pr-8">Verification</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logs?.map((log: any) => (
                    <TableRow key={log.id} className="border-white/5 hover:bg-white/5 group transition-all">
                      <TableCell className="pl-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                            <Clock className="w-4 h-4 text-primary" />
                          </div>
                          <span className="text-sm font-black italic uppercase tracking-tighter">
                            {format(new Date(log.checkInTime), "hh:mm:ss a")}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                          <CalendarDays className="w-3.5 h-3.5" />
                          {format(new Date(log.checkInTime), "MMM dd, yyyy")}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[9px] font-black uppercase">
                          {log.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-8">
                        <span className="text-[9px] font-bold text-muted-foreground/40 uppercase tracking-widest">CLOUD_VERIFIED</span>
                      </TableCell>
                    </TableRow>
                  ))}
                  {(!logs || logs.length === 0) && (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-20 text-muted-foreground uppercase italic text-xs tracking-widest font-black">
                        No entry logs found in the registry.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
