"use client";

import { useState, useEffect } from "react";
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Edit2, 
  Trash2, 
  Filter,
  UserPlus,
  Mail,
  Phone,
  Calendar,
  Sparkles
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

const initialMembers = [
  { id: "M001", name: "Sarah Jenkins", age: 28, phone: "+1 555-0101", type: "Premium", startDate: "2023-11-15", expiryDate: "2024-11-15", status: "Active", avatar: "https://picsum.photos/seed/m1/100/100", expiryDays: 240, lastSeen: "2024-05-18" },
  { id: "M002", name: "David Wilson", age: 34, phone: "+1 555-0102", type: "Basic", startDate: "2024-01-10", expiryDate: "2024-06-10", status: "Active", avatar: "https://picsum.photos/seed/m2/100/100", expiryDays: 15, lastSeen: "2024-05-20" },
  { id: "M003", name: "Michael Brown", age: 42, phone: "+1 555-0103", type: "Gold", startDate: "2023-05-20", expiryDate: "2024-05-20", status: "Expiring", avatar: "https://picsum.photos/seed/m3/100/100", expiryDays: 1, lastSeen: "2024-04-15" },
  { id: "M004", name: "Emily Davis", age: 26, phone: "+1 555-0104", type: "Premium", startDate: "2024-03-01", expiryDate: "2025-03-01", status: "Active", avatar: "https://picsum.photos/seed/m4/100/100", expiryDays: 280, lastSeen: "2024-05-21" },
  { id: "M005", name: "James Taylor", age: 31, phone: "+1 555-0105", type: "Gold", startDate: "2023-12-01", expiryDate: "2024-06-01", status: "Active", avatar: "https://picsum.photos/seed/m5/100/100", expiryDays: 10, lastSeen: "2024-05-19" },
];

export default function MembersPage() {
  const [members, setMembers] = useState(initialMembers);
  const [searchTerm, setSearchTerm] = useState("");
  const [recommendations, setRecommendations] = useState<MemberEngagementRecommendationsOutput | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.id.toLowerCase().includes(searchTerm.toLowerCase())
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
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-foreground">Members Management</h1>
          <p className="text-muted-foreground mt-1">Manage, add, and monitor your gym members.</p>
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gradient-button gap-2">
              <UserPlus className="w-4 h-4" /> Add New Member
            </Button>
          </DialogTrigger>
          <DialogContent className="glass-card border-white/10 sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Add Member Profile</DialogTitle>
              <DialogDescription>Create a new membership record.</DialogDescription>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input placeholder="John Doe" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Age</Label>
                <Input type="number" placeholder="25" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <Input placeholder="+1 (555) 000-0000" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Membership Type</Label>
                <Select>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue placeholder="Select Plan" />
                  </SelectTrigger>
                  <SelectContent className="glass-card">
                    <SelectItem value="basic">Basic</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                    <SelectItem value="gold">Gold</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Input type="date" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Expiry Date</Label>
                <Input type="date" className="bg-white/5 border-white/10" />
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Photo Upload</Label>
                <div className="h-32 border-2 border-dashed border-white/10 rounded-xl flex items-center justify-center bg-white/5 cursor-pointer hover:bg-white/10 transition-colors">
                  <p className="text-sm text-muted-foreground">Click or drag photo here</p>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" className="hover:bg-white/5">Cancel</Button>
              <Button className="gradient-button">Save Member</Button>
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
                  placeholder="Search by name or ID..." 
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
                    <TableHead className="text-muted-foreground">Member</TableHead>
                    <TableHead className="text-muted-foreground">ID</TableHead>
                    <TableHead className="text-muted-foreground">Plan</TableHead>
                    <TableHead className="text-muted-foreground">Expiry Date</TableHead>
                    <TableHead className="text-muted-foreground">Status</TableHead>
                    <TableHead className="text-right text-muted-foreground">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredMembers.map((member) => (
                    <TableRow key={member.id} className="border-white/5 hover:bg-white/5 group transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10 border border-white/10 group-hover:border-primary/50 transition-colors">
                            <AvatarImage src={member.avatar} />
                            <AvatarFallback>{member.name.substring(0, 2)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-foreground">{member.name}</p>
                            <p className="text-xs text-muted-foreground">{member.phone}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">{member.id}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-medium bg-white/5 border-white/10">
                          {member.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                          {member.expiryDate}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          className={cn(
                            "font-semibold",
                            member.status === 'Active' ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : 
                            "bg-amber-500/10 text-amber-500 border-amber-500/20"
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
                            <DropdownMenuItem className="cursor-pointer gap-2">
                              <Edit2 className="w-4 h-4" /> Edit Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer gap-2">
                              <Calendar className="w-4 h-4" /> View Attendance
                            </DropdownMenuItem>
                            <DropdownMenuItem className="cursor-pointer text-destructive focus:text-destructive gap-2">
                              <Trash2 className="w-4 h-4" /> Delete Member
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
              <CardTitle className="text-lg font-headline flex items-center gap-2 text-primary">
                <Sparkles className="w-5 h-5" /> Smart Retention
              </CardTitle>
              <p className="text-xs text-muted-foreground">Proactive re-engagement suggestions</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {isAiLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="space-y-2 p-3 rounded-lg border border-white/5 bg-white/5 animate-pulse">
                    <div className="h-4 bg-white/10 rounded w-1/2"></div>
                    <div className="h-3 bg-white/10 rounded w-full"></div>
                    <div className="h-3 bg-white/10 rounded w-3/4"></div>
                  </div>
                ))
              ) : (
                recommendations?.recommendations.map((rec, i) => (
                  <div key={i} className="p-3 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 transition-colors group">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-sm text-foreground">{rec.memberName}</span>
                      <Badge variant="outline" className="text-[10px] py-0 h-4 border-rose-500/30 text-rose-500 bg-rose-500/5">
                        {rec.riskReason}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed italic">
                      "{rec.recommendation}"
                    </p>
                    <div className="mt-2 flex gap-2">
                      <Button variant="ghost" size="sm" className="h-7 text-[10px] px-2 text-primary hover:text-primary hover:bg-primary/10">
                        <Mail className="w-3 h-3 mr-1" /> Email
                      </Button>
                      <Button variant="ghost" size="sm" className="h-7 text-[10px] px-2 text-primary hover:text-primary hover:bg-primary/10">
                        <Phone className="w-3 h-3 mr-1" /> Call
                      </Button>
                    </div>
                  </div>
                ))
              )}
              {!isAiLoading && recommendations?.recommendations.length === 0 && (
                <div className="text-center py-10">
                  <div className="bg-emerald-500/10 text-emerald-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <UserCheck className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-medium">All members on track!</p>
                  <p className="text-xs text-muted-foreground mt-1">No retention risks identified today.</p>
                </div>
              )}
              <Button 
                variant="outline" 
                className="w-full text-xs h-9 border-primary/20 hover:bg-primary/20 text-primary mt-2"
                onClick={fetchRecommendations}
                disabled={isAiLoading}
              >
                Refresh Analysis
              </Button>
            </CardContent>
          </Card>

          <Card className="glass-card border-none overflow-hidden group">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-headline text-muted-foreground">Membership Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-foreground">Premium</span>
                    <span className="text-muted-foreground">45%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[45%] rounded-full group-hover:brightness-110 transition-all duration-500"></div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-foreground">Gold</span>
                    <span className="text-muted-foreground">30%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 w-[30%] rounded-full group-hover:brightness-110 transition-all duration-500"></div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-foreground">Basic</span>
                    <span className="text-muted-foreground">25%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-accent w-[25%] rounded-full group-hover:brightness-110 transition-all duration-500"></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Additional icons fix
import { UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";
