
"use client";

import { useState } from "react";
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
  Ban,
  Loader2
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
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, doc, deleteDoc } from "firebase/firestore";

export default function ApiKeysPage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Connect to live Cloud Registry
  const membersRef = useMemoFirebase(() => collection(firestore, "members"), [firestore]);
  const { data: members = [], isLoading } = useCollection(membersRef);

  const handleCopy = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
    toast({
      title: "Key Copied",
      description: "Member access key copied to clipboard.",
    });
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(firestore, "members", id));
      toast({
        title: "Member Purged",
        description: "Access key and member data removed from registry.",
      });
    } catch (e) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to purge security token.",
      });
    }
  };

  const filtered = (members || []).filter(m => 
    m.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.apiKey?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeCount = (members || []).filter(m => {
    const expiry = new Date(m.expiryDate);
    return expiry > new Date();
  }).length;

  const expiredCount = (members || []).length - activeCount;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase italic text-neon">
            Access <span className="text-primary">Shield</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-[10px] uppercase font-black tracking-widest flex items-center gap-2">
            <ShieldCheck className="w-3 h-3 text-primary" /> Real-time Security Token Management
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-white/10 hover:bg-white/5 font-black uppercase text-xs">
            <ShieldAlert className="w-4 h-4 mr-2 text-primary" /> Audit Logs
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {[
          { label: "Active Keys", value: activeCount, icon: ShieldCheck, color: "text-emerald-500" },
          { label: "Blocked/Expired", value: expiredCount, icon: Ban, color: "text-rose-500" },
          { label: "Total Registry", value: (members || []).length, icon: RefreshCw, color: "text-primary" },
          { label: "Cloud Status", value: "LIVE-SYNC", icon: Eye, color: "text-sky-500" },
        ].map((stat, i) => (
          <Card key={i} className="glass-card border-none hover:neon-border transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-2">
                <stat.icon className={cn("w-5 h-5", stat.color)} />
                <Badge variant="outline" className="text-[10px] border-white/5 opacity-50 uppercase font-black">Cloud</Badge>
              </div>
              <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{stat.label}</p>
              <h3 className="text-2xl font-black mt-1">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : stat.value}
              </h3>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card border-none overflow-hidden">
        <CardHeader className="flex flex-col md:flex-row md:items-center justify-between space-y-4 border-b border-white/5 bg-white/5 px-8 py-6">
          <div>
            <CardTitle className="text-xl font-black uppercase italic tracking-tighter">Key <span className="text-primary">Manifest</span></CardTitle>
            <CardDescription className="text-[10px] uppercase font-bold tracking-widest">Authorized Member Access Registry</CardDescription>
          </div>
          <div className="relative w-full max-sm:max-w-none max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Filter by name or key..." 
              className="pl-10 bg-black/20 border-white/10 h-11 rounded-xl"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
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
                  <TableHead className="text-[10px] uppercase font-black text-muted-foreground pl-8">Member</TableHead>
                  <TableHead className="text-[10px] uppercase font-black text-muted-foreground">Security Key</TableHead>
                  <TableHead className="text-[10px] uppercase font-black text-muted-foreground">Plan</TableHead>
                  <TableHead className="text-[10px] uppercase font-black text-muted-foreground">Status</TableHead>
                  <TableHead className="text-right text-[10px] uppercase font-black text-muted-foreground pr-8">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((m) => {
                  const today = new Date();
                  const expiry = new Date(m.expiryDate);
                  const isActive = expiry > today;
                  
                  return (
                    <TableRow key={m.id} className="border-white/5 hover:bg-white/5 group">
                      <TableCell className="font-black uppercase italic text-sm pl-8 py-5">{m.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 group/key">
                          <code className="text-[11px] font-mono text-primary bg-primary/10 px-3 py-1.5 rounded-lg border border-primary/20 font-black tracking-widest">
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
                        <Badge variant="outline" className="text-[9px] font-black uppercase text-primary border-primary/30">
                          {m.type || m.plan}
                        </Badge>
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
                      <TableCell className="text-right pr-8">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-9 w-9 hover:bg-rose-500/10 hover:text-rose-500"
                          onClick={() => handleDelete(m.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-20 text-muted-foreground text-[10px] uppercase italic tracking-widest font-black">
                      Cloud Registry Empty or No Matching Security Tokens
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
