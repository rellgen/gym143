"use client";

import { useState, useMemo } from "react";
import { 
  Key, 
  Search, 
  Copy, 
  Trash2, 
  Check, 
  ShieldAlert, 
  RefreshCw,
  Eye,
  ShieldCheck,
  Ban
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useFirestore, useCollection } from "@/firebase";
import { collection, deleteDoc, doc } from "firebase/firestore";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

export default function ApiKeysPage() {
  const { toast } = useToast();
  const db = useFirestore();
  
  const membersCollection = useMemo(() => db ? collection(db, "members") : null, [db]);
  const { data: members = [], loading } = useCollection(membersCollection);

  const [searchTerm, setSearchTerm] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
    toast({
      title: "Key Copied",
      description: "Member access key copied to clipboard.",
    });
  };

  const handleDelete = (id: string) => {
    if (!db) return;
    const docRef = doc(db, "members", id);
    deleteDoc(docRef).catch(async () => {
      errorEmitter.emit("permission-error", new FirestorePermissionError({
        path: `members/${id}`,
        operation: "delete"
      }));
    });
  };

  const filtered = members.filter(m => 
    m.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.apiKey?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeCount = members.filter(m => {
    const expiryDateStr = m.expiryDate || m.expiry;
    if (!expiryDateStr) return false;
    const expiry = new Date(expiryDateStr);
    return expiry > new Date();
  }).length;

  const expiredCount = members.length - activeCount;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase italic">
            Access <span className="text-primary">Shield</span>
          </h1>
          <p className="text-muted-foreground mt-1">Real-time Firebase API Security Management.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-white/10 hover:bg-white/5 font-black uppercase text-xs">
            <ShieldAlert className="w-4 h-4 mr-2 text-primary" /> Cloud Audit
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {[
          { label: "Active Keys", value: activeCount, icon: ShieldCheck, color: "text-emerald-500" },
          { label: "Blocked/Expired", value: expiredCount, icon: Ban, color: "text-rose-500" },
          { label: "Total Registry", value: members.length, icon: RefreshCw, color: "text-primary" },
          { label: "Sync Status", value: loading ? "Syncing..." : "Online", icon: Eye, color: "text-sky-500" },
        ].map((stat, i) => (
          <Card key={i} className="glass-card border-none">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-2">
                <stat.icon className={cn("w-5 h-5", stat.color)} />
                <Badge variant="outline" className="text-[10px] border-white/5 opacity-50">CLOUD</Badge>
              </div>
              <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{stat.label}</p>
              <h3 className="text-2xl font-black mt-1">{stat.value}</h3>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card border-none">
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <div>
            <CardTitle className="text-lg font-black uppercase italic tracking-tighter">Key <span className="text-primary">Manifest</span></CardTitle>
            <CardDescription className="text-[10px] uppercase font-bold tracking-widest">Authorized Member Access Registry (Firestore)</CardDescription>
          </div>
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Filter by name or key..." 
              className="pl-10 bg-white/5 border-white/10 h-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-white/5 hover:bg-transparent">
                <TableHead className="text-[10px] uppercase font-black text-muted-foreground">Member</TableHead>
                <TableHead className="text-[10px] uppercase font-black text-muted-foreground">Security Key</TableHead>
                <TableHead className="text-[10px] uppercase font-black text-muted-foreground">Plan</TableHead>
                <TableHead className="text-[10px] uppercase font-black text-muted-foreground">Status</TableHead>
                <TableHead className="text-right text-[10px] uppercase font-black text-muted-foreground">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((m) => {
                const today = new Date();
                const expiryDateStr = m.expiryDate || m.expiry;
                const expiry = expiryDateStr ? new Date(expiryDateStr) : new Date(0);
                const isActive = expiry > today;
                
                return (
                  <TableRow key={m.id} className="border-white/5 hover:bg-white/5 group">
                    <TableCell className="font-bold">{m.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 group/key">
                        <code className="text-xs font-mono text-primary bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/20">
                          {m.apiKey}
                        </code>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 hover:bg-primary/10 text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => handleCopy(m.apiKey)}
                        >
                          {copiedKey === m.apiKey ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px] font-black">{m.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={cn(
                          "text-[9px] font-black uppercase",
                          isActive ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                        )}
                      >
                        {isActive ? "Active" : "Expired"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 hover:bg-rose-500/10 hover:text-rose-500"
                        onClick={() => handleDelete(m.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
              {filtered.length === 0 && !loading && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-muted-foreground text-sm uppercase italic">No matching security keys found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}