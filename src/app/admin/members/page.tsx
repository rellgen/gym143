
"use client";

import { useState, useMemo } from "react";
import { 
  Search, 
  Trash2, 
  UserPlus,
  AlertCircle,
  ShieldCheck,
  RefreshCw,
  Key,
  CalendarDays
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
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
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useFirestore, useCollection } from "@/firebase";
import { collection, addDoc, deleteDoc, doc, serverTimestamp } from "firebase/firestore";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

export default function AdminMembersPage() {
  const { toast } = useToast();
  const db = useFirestore();
  
  const membersCollection = useMemo(() => db ? collection(db, "members") : null, [db]);
  const { data: members = [], loading: isMembersLoading } = useCollection(membersCollection);

  const [searchTerm, setSearchTerm] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [newMember, setNewMember] = useState({
    name: "",
    phone: "",
    age: "",
    expiryDate: "",
    apiKey: ""
  });

  const generateRandomKey = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789';
    const segment = (len: number) => Array.from({length: len}, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
    const key = `GYM-${segment(8)}`;
    setNewMember(prev => ({ ...prev, apiKey: key }));
  };

  const handleSaveMember = async () => {
    if (!newMember.name || !newMember.phone || !newMember.age || !newMember.expiryDate || !newMember.apiKey) {
      setFormError("ERROR: Complete all steps, including API key generation.");
      return;
    }
    
    if (!db) return;

    setFormError(null);
    
    const memberData = {
      name: newMember.name,
      phone: newMember.phone,
      age: newMember.age,
      type: "Premium", 
      expiryDate: newMember.expiryDate,
      apiKey: newMember.apiKey,
      createdAt: serverTimestamp(),
      lastSeen: new Date().toISOString().split('T')[0],
      status: "Active"
    };

    const membersRef = collection(db, "members");
    
    addDoc(membersRef, memberData)
      .then(() => {
        toast({
          title: "Cloud Registry Updated",
          description: `Member ${newMember.name} has been enrolled successfully.`,
        });
        // Reset and close dialog automatically as requested
        setIsAdding(false);
        setNewMember({
          name: "",
          phone: "",
          age: "",
          expiryDate: "",
          apiKey: ""
        });
      })
      .catch(async () => {
        errorEmitter.emit("permission-error", new FirestorePermissionError({
          path: "members",
          operation: "create",
          requestResourceData: memberData
        }));
      });
  };

  const handleDeleteMember = (id: string) => {
    if (!db) return;
    const docRef = doc(db, "members", id);
    deleteDoc(docRef).catch(async () => {
      errorEmitter.emit("permission-error", new FirestorePermissionError({
        path: `members/${id}`,
        operation: "delete"
      }));
    });
  };

  const filteredMembers = members.filter(m => 
    m.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.apiKey?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-black text-foreground uppercase italic tracking-tighter text-neon">
            Member <span className="text-primary">Registry</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-[10px] uppercase tracking-widest font-black flex items-center gap-2">
            <ShieldCheck className="w-3 h-3 text-primary" /> Firestore Permanent Cloud Hub
          </p>
        </div>
        
        <Dialog open={isAdding} onOpenChange={setIsAdding}>
          <DialogTrigger asChild>
            <Button className="gradient-button gap-2 px-8 py-6 rounded-2xl shadow-xl">
              <UserPlus className="w-5 h-5" /> Enroll New Member
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-white/10 sm:max-w-[500px] p-0 overflow-hidden">
            <div className="bg-primary/10 p-8 border-b border-white/5">
              <DialogHeader>
                <DialogTitle className="text-3xl font-black uppercase italic tracking-tighter text-primary">New Enrollment</DialogTitle>
                <DialogDescription className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-2">
                  Permanent Firestore Sync Protocol
                </DialogDescription>
              </DialogHeader>
            </div>
            
            <div className="p-8 space-y-6">
              {formError && (
                <Alert variant="destructive" className="bg-destructive/10 border-destructive/20">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-[10px] font-black uppercase">{formError}</AlertDescription>
                </Alert>
              )}
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-black text-muted-foreground">1. Full Name</Label>
                    <Input 
                      placeholder="e.g. Rahul Johnson" 
                      className="bg-white/5 border-white/10 h-11"
                      value={newMember.name}
                      onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-black text-muted-foreground">2. Phone Number</Label>
                    <Input 
                      placeholder="+1 555-0000" 
                      className="bg-white/5 border-white/10 h-11"
                      value={newMember.phone}
                      onChange={(e) => setNewMember({...newMember, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-black text-muted-foreground">3. Age</Label>
                    <Input 
                      type="number"
                      placeholder="25" 
                      className="bg-white/5 border-white/10 h-11"
                      value={newMember.age}
                      onChange={(e) => setNewMember({...newMember, age: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[10px] uppercase font-black text-muted-foreground">4. Expiry Date</Label>
                    <Input 
                      type="date" 
                      className="bg-white/5 border-white/10 h-11"
                      value={newMember.expiryDate}
                      onChange={(e) => setNewMember({...newMember, expiryDate: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <Label className="text-[10px] uppercase font-black text-muted-foreground">5. Security Token Generator</Label>
                  <div className="flex gap-2">
                    <Input 
                      readOnly
                      placeholder="Click to Generate"
                      className="bg-black/20 border-white/10 h-11 font-mono text-primary font-black tracking-widest"
                      value={newMember.apiKey}
                    />
                    <Button 
                      variant="outline" 
                      className="h-11 border-primary/30 text-primary hover:bg-primary/10 px-4"
                      onClick={generateRandomKey}
                    >
                      <RefreshCw className="w-4 h-4 mr-2" /> Key
                    </Button>
                  </div>
                </div>

                <Button 
                  onClick={handleSaveMember}
                  className="w-full gradient-button h-14 rounded-2xl text-lg font-black mt-4 shadow-lg"
                >
                  SAVE MEMBER TO CLOUD
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="glass-card border-none overflow-hidden">
        <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 bg-white/5 px-8 py-6">
          <div>
            <CardTitle className="text-xl font-black uppercase italic text-foreground tracking-tighter">Live <span className="text-primary">Registry</span></CardTitle>
            <CardDescription className="text-[10px] uppercase font-bold tracking-widest">Active Firestore Database Records</CardDescription>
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
              <RefreshCw className="animate-spin w-8 h-8 text-primary mx-auto mb-4" />
              <p className="text-primary uppercase font-black tracking-widest text-xs">Synchronizing Firestore...</p>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="border-white/5 hover:bg-transparent">
                  <TableHead className="text-muted-foreground uppercase font-black text-[10px] pl-8">Member Profile</TableHead>
                  <TableHead className="text-muted-foreground uppercase font-black text-[10px]">Security Key</TableHead>
                  <TableHead className="text-muted-foreground uppercase font-black text-[10px]">Expiry</TableHead>
                  <TableHead className="text-right text-muted-foreground uppercase font-black text-[10px] pr-8">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMembers.map((member: any) => (
                  <TableRow key={member.id} className="border-white/5 hover:bg-white/5 group">
                    <TableCell className="pl-8 py-5">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-10 h-10 border-2 border-white/10 group-hover:border-primary transition-all">
                          <AvatarImage src={`https://picsum.photos/seed/${member.id}/100/100`} />
                          <AvatarFallback className="bg-primary/10 text-primary font-black uppercase text-xs">{member.name?.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-black text-foreground text-sm uppercase tracking-tight italic leading-none mb-1">{member.name}</p>
                          <p className="text-[9px] text-muted-foreground font-bold">{member.phone} • {member.age} YRS</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <code className="text-[11px] bg-primary/10 text-primary px-3 py-1.5 rounded-lg border border-primary/20 font-mono font-black tracking-widest">
                        {member.apiKey}
                      </code>
                    </TableCell>
                    <TableCell className="text-[10px] font-black uppercase text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <CalendarDays className="w-3 h-3 text-primary" />
                        {member.expiryDate}
                      </div>
                    </TableCell>
                    <TableCell className="text-right pr-8">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-9 w-9 hover:bg-rose-500/10 text-rose-500 transition-colors"
                        onClick={() => handleDeleteMember(member.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredMembers.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-16 text-muted-foreground uppercase font-black tracking-widest text-xs italic">
                      No Records in Cloud Hub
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
