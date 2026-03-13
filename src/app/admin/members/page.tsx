
"use client";

import { useState, useMemo } from "react";
import { 
  Search, 
  MoreHorizontal, 
  Edit2, 
  Trash2, 
  Filter,
  UserPlus,
  Sparkles,
  Key,
  Copy,
  Check,
  AlertCircle,
  ShieldCheck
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
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useFirestore, useCollection } from "@/firebase";
import { collection, addDoc, deleteDoc, doc, serverTimestamp } from "firebase/firestore";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

const generateRandomKey = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
  const segment = (len: number) => Array.from({length: len}, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
  return `GYM-${segment(8)}`;
};

export default function AdminMembersPage() {
  const { toast } = useToast();
  const db = useFirestore();
  
  const membersCollection = useMemo(() => db ? collection(db, "members") : null, [db]);
  const { data: members = [], loading: isMembersLoading } = useCollection(membersCollection);

  const [searchTerm, setSearchTerm] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const [newMember, setNewMember] = useState({
    name: "",
    phone: "",
    age: "",
    type: "Gold",
    expiry: "",
    apiKey: ""
  });

  const filteredMembers = members.filter(m => 
    m.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.apiKey?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEnrollAndSave = async () => {
    if (!newMember.name || !newMember.phone || !newMember.age || !newMember.expiry) {
      setFormError("Please fill all fields (1-4) before enrolling.");
      return;
    }
    
    if (!db) return;

    setFormError(null);
    const generatedKey = generateRandomKey();
    
    const memberData = {
      name: newMember.name,
      phone: newMember.phone,
      age: newMember.age,
      type: newMember.type,
      expiry: newMember.expiry,
      apiKey: generatedKey,
      createdAt: serverTimestamp(),
      lastSeen: new Date().toISOString().split('T')[0]
    };

    const membersRef = collection(db, "members");
    addDoc(membersRef, memberData)
      .then(() => {
        toast({
          title: "Enrollment Successful",
          description: `Key generated: ${generatedKey}. Data saved to Firestore.`,
        });
        setIsAdding(false);
        setNewMember({
          name: "",
          phone: "",
          age: "",
          type: "Gold",
          expiry: "",
          apiKey: ""
        });
      })
      .catch(async (error) => {
        errorEmitter.emit("permission-error", new FirestorePermissionError({
          path: "members",
          operation: "create",
          requestResourceData: memberData
        }));
      });
  };

  const handleCopyKey = (key: string, id: string) => {
    navigator.clipboard.writeText(key);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    toast({
      title: "Key Copied",
      description: "API Key saved to clipboard",
    });
  };

  const handleDeleteMember = (id: string) => {
    if (!db) return;
    const docRef = doc(db, "members", id);
    deleteDoc(docRef)
      .catch(async (error) => {
        errorEmitter.emit("permission-error", new FirestorePermissionError({
          path: `members/${id}`,
          operation: "delete"
        }));
      });

    toast({
      title: "Member Removed",
      description: "Data purged from registry.",
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-black text-foreground uppercase italic tracking-tighter text-neon">
            Member <span className="text-primary">Registry</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-xs uppercase tracking-widest font-bold">Cloud Persistence Hub</p>
        </div>
        
        <Dialog open={isAdding} onOpenChange={(open) => {
          setIsAdding(open);
          if (!open) {
            setFormError(null);
            setNewMember(prev => ({ ...prev, apiKey: "" }));
          }
        }}>
          <DialogTrigger asChild>
            <Button className="gradient-button gap-2 px-6">
              <UserPlus className="w-4 h-4" /> Enroll New Member
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-white/10 sm:max-w-[500px] overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
            <DialogHeader>
              <DialogTitle className="text-2xl font-black uppercase italic tracking-tighter">Gym Member Add</DialogTitle>
              <DialogDescription className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Sequential Enrollment Flow (Firestore Persistent)
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4 py-4">
              {formError && (
                <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 py-2">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-[10px] font-black uppercase">{formError}</AlertDescription>
                </Alert>
              )}
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-[10px] uppercase font-black text-muted-foreground">1. Member Name</Label>
                  <Input 
                    placeholder="Enter Name" 
                    className="bg-white/5 border-white/10 h-11 focus:border-primary/50"
                    value={newMember.name}
                    onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] uppercase font-black text-muted-foreground">2. Phone Number</Label>
                  <Input 
                    placeholder="Enter Phone" 
                    className="bg-white/5 border-white/10 h-11 focus:border-primary/50"
                    value={newMember.phone}
                    onChange={(e) => setNewMember({...newMember, phone: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-[10px] uppercase font-black text-muted-foreground">3. Age</Label>
                    <Input 
                      type="number"
                      placeholder="Enter Age" 
                      className="bg-white/5 border-white/10 h-11 focus:border-primary/50"
                      value={newMember.age}
                      onChange={(e) => setNewMember({...newMember, age: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-[10px] uppercase font-black text-muted-foreground">4. Expiry Date</Label>
                    <Input 
                      type="date" 
                      className="bg-white/5 border-white/10 h-11 focus:border-primary/50"
                      value={newMember.expiry}
                      onChange={(e) => setNewMember({...newMember, expiry: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-[10px] uppercase font-black text-muted-foreground">Membership Plan</Label>
                  <Select value={newMember.type} onValueChange={(val) => setNewMember({...newMember, type: val})}>
                    <SelectTrigger className="bg-white/5 border-white/10 h-11">
                      <SelectValue placeholder="Select Plan" />
                    </SelectTrigger>
                    <SelectContent className="glass-card">
                      <SelectItem value="Basic">Basic Access</SelectItem>
                      <SelectItem value="Premium">Elite Premium</SelectItem>
                      <SelectItem value="Gold">Immortal Gold</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  onClick={handleEnrollAndSave}
                  className="w-full bg-primary text-primary-foreground font-black uppercase tracking-tighter h-12 shadow-[0_0_20px_rgba(134,204,36,0.3)] hover:brightness-110 transition-all mt-4"
                >
                  5. Generate API Key & Save
                </Button>
              </div>
            </div>
            
            <DialogFooter>
              <Button variant="ghost" onClick={() => setIsAdding(false)} className="hover:bg-white/5 font-black uppercase text-xs">Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <Card className="glass-card border-none">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name or API key..." 
                className="pl-10 bg-white/5 border-white/10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent>
            {isMembersLoading ? (
              <div className="py-20 text-center animate-pulse text-primary uppercase font-black tracking-widest">Syncing Firestore Registry...</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="border-white/5 hover:bg-transparent">
                    <TableHead className="text-muted-foreground uppercase font-black text-[10px]">Member</TableHead>
                    <TableHead className="text-muted-foreground uppercase font-black text-[10px]">API Key</TableHead>
                    <TableHead className="text-muted-foreground uppercase font-black text-[10px]">Plan</TableHead>
                    <TableHead className="text-muted-foreground uppercase font-black text-[10px]">Status</TableHead>
                    <TableHead className="text-right text-muted-foreground uppercase font-black text-[10px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMembers.map((member) => {
                    const today = new Date();
                    const expiryDate = new Date(member.expiry);
                    const isActive = expiryDate > today;
                    
                    return (
                      <TableRow key={member.id} className="border-white/5 hover:bg-white/5 group transition-colors">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="w-10 h-10 border border-white/10 group-hover:border-primary transition-colors">
                              <AvatarImage src={`https://picsum.photos/seed/${member.id}/100/100`} />
                              <AvatarFallback className="bg-primary/10 text-primary font-bold">{member.name?.substring(0, 2)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold text-foreground text-sm">{member.name}</p>
                              <p className="text-[10px] text-muted-foreground font-mono">ID: {member.id} • AGE: {member.age}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <code className="text-[10px] bg-primary/5 text-primary px-2 py-1 rounded border border-primary/20 font-mono font-bold tracking-tight">
                              {member.apiKey}
                            </code>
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
                              isActive ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : 
                              "bg-rose-500/10 text-rose-500 border-rose-500/20"
                            )}
                          >
                            {isActive ? "Active" : "Expired"}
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
                              <DropdownMenuItem 
                                className="cursor-pointer text-rose-500 focus:text-rose-500 gap-2 font-bold uppercase text-[10px] py-2.5"
                                onClick={() => handleDeleteMember(member.id)}
                              >
                                <Trash2 className="w-4 h-4" /> Revoke Access
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
