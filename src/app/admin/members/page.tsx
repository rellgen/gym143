
"use client";

import { useState, useMemo } from "react";
import { 
  Search, 
  MoreHorizontal, 
  Trash2, 
  UserPlus,
  Key,
  Copy,
  Check,
  AlertCircle,
  ShieldCheck,
  Smartphone,
  Calendar,
  User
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
    expiry: ""
  });

  const filteredMembers = members.filter(m => 
    m.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.apiKey?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEnrollAndSave = async () => {
    // Validation for all 4 fields before step 5
    if (!newMember.name || !newMember.phone || !newMember.age || !newMember.expiry) {
      setFormError("CRITICAL: Fill all fields (1-4) before generating access key.");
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
    
    // Step 5: Generate Key and Save to Firebase (All-time save)
    addDoc(membersRef, memberData)
      .then(() => {
        toast({
          title: "Cloud Registry Updated",
          description: `Key generated: ${generatedKey}. Member is now live.`,
        });
        setIsAdding(false);
        setNewMember({
          name: "",
          phone: "",
          age: "",
          type: "Gold",
          expiry: ""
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
      title: "Access Revoked",
      description: "Member data purged from Cloud Registry.",
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-black text-foreground uppercase italic tracking-tighter text-neon">
            Member <span className="text-primary">Architecture</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-[10px] uppercase tracking-widest font-black flex items-center gap-2">
            <ShieldCheck className="w-3 h-3 text-primary" /> Firestore Managed Registry
          </p>
        </div>
        
        <Dialog open={isAdding} onOpenChange={(open) => {
          setIsAdding(open);
          if (!open) setFormError(null);
        }}>
          <DialogTrigger asChild>
            <Button className="gradient-button gap-2 px-8 py-6 rounded-2xl shadow-[0_0_30px_rgba(134,204,36,0.3)]">
              <UserPlus className="w-5 h-5" /> Enroll Elite Member
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-white/10 sm:max-w-[500px] overflow-hidden p-0">
            <div className="bg-primary/10 p-8 border-b border-white/5">
              <DialogHeader>
                <DialogTitle className="text-3xl font-black uppercase italic tracking-tighter text-primary">Enrollment Flow</DialogTitle>
                <DialogDescription className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-2">
                  Sequential Cloud Registry Creation
                </DialogDescription>
              </DialogHeader>
            </div>
            
            <div className="p-8 space-y-6">
              {formError && (
                <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 animate-bounce">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-[10px] font-black uppercase">{formError}</AlertDescription>
                </Alert>
              )}
              
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-black text-muted-foreground flex items-center gap-2">
                    <User className="w-3 h-3" /> 1. Member Name
                  </Label>
                  <Input 
                    placeholder="Full Name" 
                    className="bg-white/5 border-white/10 h-12 rounded-xl focus:border-primary/50 text-base"
                    value={newMember.name}
                    onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] uppercase font-black text-muted-foreground flex items-center gap-2">
                    <Smartphone className="w-3 h-3" /> 2. Phone Number
                  </Label>
                  <Input 
                    placeholder="Contact Number" 
                    className="bg-white/5 border-white/10 h-12 rounded-xl focus:border-primary/50 text-base"
                    value={newMember.phone}
                    onChange={(e) => setNewMember({...newMember, phone: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-black text-muted-foreground flex items-center gap-2">
                      <User className="w-3 h-3" /> 3. Age
                    </Label>
                    <Input 
                      type="number"
                      placeholder="Age" 
                      className="bg-white/5 border-white/10 h-12 rounded-xl focus:border-primary/50 text-base"
                      value={newMember.age}
                      onChange={(e) => setNewMember({...newMember, age: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-black text-muted-foreground flex items-center gap-2">
                      <Calendar className="w-3 h-3" /> 4. Expiry Date
                    </Label>
                    <Input 
                      type="date" 
                      className="bg-white/5 border-white/10 h-12 rounded-xl focus:border-primary/50 text-base"
                      value={newMember.expiry}
                      onChange={(e) => setNewMember({...newMember, expiry: e.target.value})}
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <Button 
                    onClick={handleEnrollAndSave}
                    className="w-full bg-primary text-primary-foreground font-black uppercase tracking-tighter h-14 rounded-2xl shadow-[0_0_30px_rgba(134,204,36,0.3)] hover:brightness-110 active:scale-95 transition-all text-lg"
                  >
                    5. Generate API Key & Save (Cloud)
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="bg-black/40 p-4 border-t border-white/5 flex justify-end">
              <Button variant="ghost" onClick={() => setIsAdding(false)} className="hover:bg-white/5 font-black uppercase text-xs">Abort Operation</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="glass-card border-none overflow-hidden">
        <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 bg-white/5 px-8 py-6">
          <div>
            <CardTitle className="text-xl font-black uppercase italic text-foreground tracking-tighter">Live <span className="text-primary">Registry</span></CardTitle>
            <CardDescription className="text-[10px] uppercase font-bold tracking-widest">Active Member Profiles on Firestore</CardDescription>
          </div>
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name or key..." 
              className="pl-10 bg-black/20 border-white/10 rounded-xl h-11"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {isMembersLoading ? (
            <div className="py-24 text-center">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
              <p className="text-primary uppercase font-black tracking-widest text-xs">Accessing Cloud Registry...</p>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="border-white/5 hover:bg-transparent">
                  <TableHead className="text-muted-foreground uppercase font-black text-[10px] pl-8">Member Profile</TableHead>
                  <TableHead className="text-muted-foreground uppercase font-black text-[10px]">API Security Key</TableHead>
                  <TableHead className="text-muted-foreground uppercase font-black text-[10px]">Plan Tier</TableHead>
                  <TableHead className="text-muted-foreground uppercase font-black text-[10px]">Auth Status</TableHead>
                  <TableHead className="text-right text-muted-foreground uppercase font-black text-[10px] pr-8">Manage</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMembers.map((member) => {
                  const today = new Date();
                  const expiryDate = new Date(member.expiry);
                  const isActive = expiryDate > today;
                  
                  return (
                    <TableRow key={member.id} className="border-white/5 hover:bg-white/5 group transition-colors">
                      <TableCell className="pl-8 py-6">
                        <div className="flex items-center gap-4">
                          <Avatar className="w-12 h-12 border-2 border-white/10 group-hover:border-primary transition-all duration-500 shadow-xl">
                            <AvatarImage src={`https://picsum.photos/seed/${member.id}/100/100`} />
                            <AvatarFallback className="bg-primary/10 text-primary font-black">{member.name?.substring(0, 2).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-black text-foreground text-sm uppercase tracking-tight italic">{member.name}</p>
                            <p className="text-[10px] text-muted-foreground font-bold flex items-center gap-2 mt-1">
                              <Smartphone className="w-2 h-2" /> {member.phone} • AGE: {member.age}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <code className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-lg border border-primary/20 font-mono font-black tracking-widest shadow-[0_0_10px_rgba(134,204,36,0.1)]">
                            {member.apiKey}
                          </code>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 hover:bg-primary/10 text-primary opacity-0 group-hover:opacity-100 transition-all"
                            onClick={() => handleCopyKey(member.apiKey, member.id)}
                          >
                            {copiedId === member.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-black text-[10px] bg-white/5 border-white/10 py-1 px-3">
                          {member.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          className={cn(
                            "font-black text-[9px] uppercase tracking-widest px-3 py-1",
                            isActive ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : 
                            "bg-rose-500/10 text-rose-500 border-rose-500/20"
                          )}
                        >
                          {isActive ? "Authorized" : "Blocked"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right pr-8">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-10 w-10 hover:bg-rose-500/10 text-rose-500 hover:text-rose-500 transition-colors"
                          onClick={() => handleDeleteMember(member.id)}
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
                {filteredMembers.length === 0 && !isMembersLoading && (
                  <TableRow>
                    <TableCell colSpan={5} className="py-32 text-center text-muted-foreground text-xs font-black uppercase tracking-widest italic opacity-50">
                      No matching records found in Firestore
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
