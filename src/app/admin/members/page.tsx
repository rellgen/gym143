
"use client";

import { useState, useEffect } from "react";
import { 
  Search, 
  MoreHorizontal, 
  Edit2, 
  Trash2, 
  Filter,
  UserPlus,
  Mail,
  Phone,
  Calendar,
  Sparkles,
  UserCheck,
  Key,
  Copy,
  Check
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { getMemberEngagementRecommendations, MemberEngagementRecommendationsOutput } from "@/ai/flows/member-engagement-recommendations-flow";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const generateApiKey = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const segment = (len: number) => Array.from({length: len}, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
  return `GYM-${segment(6)}-${segment(4)}`;
};

const initialMembers = [
  { id: "M001", name: "Sarah Jenkins", email: "sarah@example.com", phone: "+1 555-0101", type: "Premium", startDate: "2023-11-15", expiryDate: "2024-11-15", status: "Active", apiKey: "GYM-X92KD4-A8B7", avatar: "https://picsum.photos/seed/m1/100/100", expiryDays: 240, lastSeen: "2024-05-18" },
  { id: "M002", name: "David Wilson", email: "david@example.com", phone: "+1 555-0102", type: "Basic", startDate: "2024-01-10", expiryDate: "2024-06-10", status: "Active", apiKey: "GYM-K4H7D2-9Z1X", avatar: "https://picsum.photos/seed/m2/100/100", expiryDays: 15, lastSeen: "2024-05-20" },
  { id: "M003", name: "Michael Brown", email: "michael@example.com", phone: "+1 555-0103", type: "Gold", startDate: "2023-05-20", expiryDate: "2024-05-20", status: "Expiring", apiKey: "GYM-A8X2K9-CF02", avatar: "https://picsum.photos/seed/m3/100/100", expiryDays: 1, lastSeen: "2024-04-15" },
];

export default function AdminMembersPage() {
  const { toast } = useToast();
  const [members, setMembers] = useState(initialMembers);
  const [searchTerm, setSearchTerm] = useState("");
  const [recommendations, setRecommendations] = useState<MemberEngagementRecommendationsOutput | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [newMember, setNewMember] = useState({
    name: "",
    email: "",
    phone: "",
    type: "Basic",
    startDate: new Date().toISOString().split('T')[0],
    expiryDate: "",
    apiKey: ""
  });

  useEffect(() => {
    // Sync with localStorage for the login page to use
    localStorage.setItem('gym_member_registry', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    if (isAdding) {
      setNewMember(prev => ({ ...prev, apiKey: generateApiKey() }));
    }
  }, [isAdding]);

  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.apiKey.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const fetchRecommendations = async () => {
    setIsAiLoading(true);
    try {
      const data = {
        members: members.map(m => ({
          id: m.id,
          name: m.name,
          membershipType: m.type,
          lastAttendanceDate: m.lastSeen,
          membershipExpiryDaysRemaining: m.expiryDays
        }))
      };
      const result = await getMemberEngagementRecommendations(data);
      setRecommendations(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, [members.length]);

  const handleAddMember = () => {
    const id = `M00${members.length + 1}`;
    const expiry = new Date(newMember.expiryDate);
    const today = new Date();
    const expiryDays = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    const memberToAdd = {
      ...newMember,
      id,
      status: expiryDays > 0 ? "Active" : "Expired",
      avatar: `https://picsum.photos/seed/${id}/100/100`,
      expiryDays,
      lastSeen: new Date().toISOString().split('T')[0]
    };
    setMembers([...members, memberToAdd]);
    setIsAdding(false);
    toast({
      title: "Member Enrolled",
      description: `New security key generated for ${newMember.name}`,
    });
    setNewMember({
      name: "",
      email: "",
      phone: "",
      type: "Basic",
      startDate: new Date().toISOString().split('T')[0],
      expiryDate: "",
      apiKey: ""
    });
  };

  const handleCopyKey = (key: string, id: string) => {
    navigator.clipboard.writeText(key);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    toast({
      title: "Key Copied",
      description: "API Security Key saved to clipboard",
    });
  };

  const handleDeleteMember = (id: string) => {
    setMembers(members.filter(m => m.id !== id));
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-black text-foreground uppercase italic tracking-tighter">Member <span className="text-primary">Registry</span></h1>
          <p className="text-muted-foreground mt-1">HQ Centralized Membership & API Access Management</p>
        </div>
        
        <Dialog open={isAdding} onOpenChange={setIsAdding}>
          <DialogTrigger asChild>
            <Button className="gradient-button gap-2">
              <UserPlus className="w-4 h-4" /> Add New Member
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-white/10 sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Enroll New Member</DialogTitle>
              <DialogDescription>Create a profile and generate an access API key.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input 
                  placeholder="John Doe" 
                  className="bg-white/5 border-white/10"
                  value={newMember.name}
                  onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input 
                  type="email" 
                  placeholder="john@example.com" 
                  className="bg-white/5 border-white/10"
                  value={newMember.email}
                  onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <Label>Membership Type</Label>
                <Select value={newMember.type} onValueChange={(val) => setNewMember({...newMember, type: val})}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue placeholder="Select Plan" />
                  </SelectTrigger>
                  <SelectContent className="glass-card">
                    <SelectItem value="Basic">Basic</SelectItem>
                    <SelectItem value="Premium">Premium</SelectItem>
                    <SelectItem value="Gold">Gold</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Expiry Date</Label>
                <Input 
                  type="date" 
                  className="bg-white/5 border-white/10"
                  value={newMember.expiryDate}
                  onChange={(e) => setNewMember({...newMember, expiryDate: e.target.value})}
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label className="text-primary">Auto-Generated API Security Key</Label>
                <div className="flex gap-2">
                  <Input 
                    readOnly
                    className="bg-primary/5 border-primary/20 text-primary font-mono font-bold"
                    value={newMember.apiKey}
                  />
                  <Button variant="outline" size="icon" onClick={() => setNewMember(p => ({...p, apiKey: generateApiKey()}))} className="border-white/10 hover:bg-white/5">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </Button>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setIsAdding(false)} className="hover:bg-white/5">Cancel</Button>
              <Button className="gradient-button" onClick={handleAddMember}>Save & Activate</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="xl:col-span-3 space-y-4">
          <Card className="glass-card border-none">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search by name, key or ID..." 
                  className="pl-10 bg-white/5 border-white/10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon" className="border-white/10 hover:bg-white/5 ml-4">
                <Filter className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="border-white/5 hover:bg-transparent">
                    <TableHead className="text-muted-foreground uppercase font-black text-[10px]">Member</TableHead>
                    <TableHead className="text-muted-foreground uppercase font-black text-[10px]">Security Key</TableHead>
                    <TableHead className="text-muted-foreground uppercase font-black text-[10px]">Plan</TableHead>
                    <TableHead className="text-muted-foreground uppercase font-black text-[10px]">Status</TableHead>
                    <TableHead className="text-right text-muted-foreground uppercase font-black text-[10px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMembers.map((member) => (
                    <TableRow key={member.id} className="border-white/5 hover:bg-white/5 group transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10 border border-white/10 group-hover:border-primary transition-colors">
                            <AvatarImage src={member.avatar} />
                            <AvatarFallback className="bg-primary/10 text-primary font-bold">{member.name.substring(0, 2)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-foreground text-sm">{member.name}</p>
                            <p className="text-[10px] text-muted-foreground font-mono">{member.id}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <code className="text-[10px] bg-primary/5 text-primary px-2 py-1 rounded border border-primary/20">{member.apiKey}</code>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-6 w-6 hover:bg-primary/10 text-primary"
                            onClick={() => handleCopyKey(member.apiKey, member.id)}
                          >
                            {copiedId === member.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-bold text-[10px] bg-white/5 border-white/10">
                          {member.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          className={cn(
                            "font-black text-[10px] uppercase",
                            member.status === 'Active' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : 
                            "bg-rose-500/10 text-rose-500 border-rose-500/20"
                          )}
                        >
                          {member.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="hover:bg-white/10">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="glass-card border-white/10">
                            <DropdownMenuItem className="cursor-pointer gap-2 font-bold uppercase text-[10px]">
                              <Edit2 className="w-4 h-4" /> Edit Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer gap-2 font-bold uppercase text-[10px]">
                              <Key className="w-4 h-4" /> Reset API Key
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="cursor-pointer text-rose-500 focus:text-rose-500 gap-2 font-bold uppercase text-[10px]"
                              onClick={() => handleDeleteMember(member.id)}
                            >
                              <Trash2 className="w-4 h-4" /> Revoke Access
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        {/* AI Recommendations Side Panel */}
        <div className="space-y-6">
          <Card className="glass-card border-none bg-primary/5 border border-primary/10 overflow-hidden relative min-h-[400px]">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-headline flex items-center gap-2 text-primary font-black uppercase italic tracking-tighter">
                <Sparkles className="w-5 h-5" /> Smart Retention
              </CardTitle>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">AI Prediction Engine</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {isAiLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="space-y-2 p-3 rounded-lg border border-white/5 bg-white/5 animate-pulse">
                    <div className="h-4 bg-white/10 rounded w-1/2"></div>
                    <div className="h-3 bg-white/10 rounded w-full"></div>
                  </div>
                ))
              ) : (
                recommendations?.recommendations.map((rec, i) => (
                  <div key={i} className="p-3 rounded-2xl border border-white/5 bg-white/5 hover:border-primary/30 transition-all group">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-xs text-foreground">{rec.memberName}</span>
                      <Badge variant="outline" className="text-[9px] h-4 border-rose-500/30 text-rose-500 bg-rose-500/5 font-black uppercase">
                        {rec.riskReason}
                      </Badge>
                    </div>
                    <p className="text-[10px] text-muted-foreground leading-relaxed italic">
                      "{rec.recommendation}"
                    </p>
                  </div>
                ))
              )}
              <Button 
                variant="outline" 
                className="w-full text-[10px] h-9 border-primary/20 hover:bg-primary/20 text-primary mt-2 font-black uppercase tracking-widest"
                onClick={fetchRecommendations}
                disabled={isAiLoading}
              >
                Refresh Analysis
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
