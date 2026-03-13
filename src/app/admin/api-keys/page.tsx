
"use client";

import { useState, useEffect } from "react";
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

export default function ApiKeysPage() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [members, setMembers] = useState<any[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const registry = localStorage.getItem('gym_member_registry');
    if (registry) {
      setMembers(JSON.parse(registry));
    }
  }, []);

  const handleCopy = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
    toast({
      title: "Key Copied",
      description: "Member access key copied to clipboard.",
    });
  };

  const filtered = members.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.apiKey.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase italic">
            Access <span className="text-primary">Shield</span>
          </h1>
          <p className="text-muted-foreground mt-1">Manage member API security keys and authorization states.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-white/10 hover:bg-white/5 font-black uppercase text-xs">
            <ShieldAlert className="w-4 h-4 mr-2 text-primary" /> Security Audit
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* API Stats */}
        {[
          { label: "Active Keys", value: members.filter(m => m.status === 'Active').length, icon: ShieldCheck, color: "text-emerald-500" },
          { label: "Blocked/Expired", value: members.filter(m => m.status !== 'Active').length, icon: Ban, color: "text-rose-500" },
          { label: "Total Requests", value: "12,482", icon: RefreshCw, color: "text-primary" },
          { label: "Uptime", value: "99.9%", icon: Eye, color: "text-sky-500" },
        ].map((stat, i) => (
          <Card key={i} className="glass-card border-none">
            <CardContent className="p-6">
              <div className="flex justify-between items-center mb-2">
                <stat.icon className={cn("w-5 h-5", stat.color)} />
                <Badge variant="outline" className="text-[10px] border-white/5 opacity-50">24H</Badge>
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
            <CardDescription className="text-[10px] uppercase font-bold tracking-widest">Authorized Member Access Registry</CardDescription>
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
              {filtered.map((m) => (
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
                        m.status === 'Active' ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                      )}
                    >
                      {m.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-rose-500/10 hover:text-rose-500">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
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
