
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dumbbell, Key, AlertCircle, CheckCircle2, Loader2, Menu, ShieldCheck, Mail, Lock } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useFirestore } from "@/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";

export default function LoginPage() {
  const router = useRouter();
  const db = useFirestore();

  const [view, setView] = useState<'client' | 'admin'>('client');
  const [apiKey, setApiKey] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleClientLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return;
    
    setIsLoading(true);
    setError(null);
    
    const normalizedKey = apiKey.trim().toUpperCase();
    
    try {
      const q = query(collection(db, "members"), where("apiKey", "==", normalizedKey));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const memberDoc = querySnapshot.docs[0];
        const member = memberDoc.data();
        
        const expiryDateStr = member.expiry;
        if (!expiryDateStr) {
          setError('ERROR: Membership data corrupted. Contact HQ.');
          setIsLoading(false);
          return;
        }

        const expiry = new Date(expiryDateStr);
        const today = new Date();
        const isActive = expiry > today;

        if (isActive) {
          setSuccess(true);
          // Standardizing session for dashboard persistence
          localStorage.setItem('user_session', JSON.stringify({
            role: 'member',
            userName: member.name,
            membershipPlan: member.type || "Gold",
            expiryDate: expiryDateStr,
            phone: member.phone || "N/A",
            age: member.age || "N/A",
            id: memberDoc.id,
          }));
          
          // Legacy plain storage for specific component compatibility
          localStorage.setItem("memberName", member.name);
          localStorage.setItem("expiry", expiryDateStr);
          localStorage.setItem("plan", member.type || "Gold");

          setTimeout(() => router.push('/dashboard'), 1000);
        } else {
          setError(`ACCESS BLOCKED: Membership for ${member.name} expired on ${expiryDateStr}.`);
        }
      } else {
        setError('Invalid API Key. No matching member found in the Cloud Database.');
      }
    } catch (err) {
      console.error(err);
      setError('Cloud connection failed. Check your network.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    // Admin access remains local-managed for this prototype
    setTimeout(() => {
      if (email === 'gymadmin07@gmail.com' && password === 'Gyamadmin101') {
        setSuccess(true);
        localStorage.setItem('user_session', JSON.stringify({
          role: 'admin',
          userName: "Admin HQ",
        }));
        setTimeout(() => router.push('/admin/dashboard'), 1000);
      } else {
        setError('Invalid Admin credentials.');
        setIsLoading(false);
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden font-body">
      <div className="absolute top-6 right-6 z-50">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 shadow-[0_0_15px_rgba(134,204,36,0.1)]">
              <Menu className="w-5 h-5 text-primary" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="glass-card border-white/10 w-48 p-1">
            <DropdownMenuItem onClick={() => { setView('client'); setError(null); }} className="cursor-pointer gap-2 py-3 font-bold uppercase text-[10px] tracking-widest rounded-xl hover:bg-primary/10">
              <Key className="w-4 h-4 text-primary" /> Member Portal
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => { setView('admin'); setError(null); }} className="cursor-pointer gap-2 py-3 font-bold uppercase text-[10px] tracking-widest text-primary rounded-xl hover:bg-primary/10">
              <ShieldCheck className="w-4 h-4" /> Admin HQ
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[160px]" />
      
      <div className="z-10 w-full max-w-md px-4">
        <div className="flex flex-col items-center mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="p-4 bg-primary/10 rounded-3xl mb-4 border border-primary/20 shadow-[0_0_30px_rgba(134,204,36,0.2)]">
            <Dumbbell className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tighter text-neon uppercase italic">CORE<span className="text-primary">FORCE</span></h1>
          <p className="text-muted-foreground mt-2 font-medium tracking-widest uppercase text-[10px]">
            {view === 'admin' ? 'Restricted Headquarters Login' : 'Verified Cloud API Key Verification'}
          </p>
        </div>

        <Card className="glass-card shadow-2xl border-white/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
          
          <CardHeader className="space-y-1 pt-8">
            <CardTitle className="text-2xl font-headline font-bold text-center">
              {view === 'admin' ? 'Admin HQ' : 'Access Gate'}
            </CardTitle>
            <CardDescription className="text-center text-xs">
              {view === 'admin' 
                ? 'Identify yourself to enter the command center.' 
                : 'Enter your Firestore-verified API Key.'}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pb-8 space-y-4">
            {view === 'client' ? (
              <form onSubmit={handleClientLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="apiKey" className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">API Security Key</Label>
                  <div className="relative">
                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/60" />
                    <Input 
                      id="apiKey" 
                      type="text" 
                      placeholder="GYM-XXXXXXXX" 
                      className="pl-10 h-12 bg-white/5 border-white/10 focus:border-primary/50 transition-all font-mono uppercase"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full gradient-button h-12 mt-4" disabled={isLoading || success}>
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify with Cloud"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Admin Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/60" />
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="admin@coreforce.gym" 
                      className="pl-10 h-12 bg-white/5 border-white/10 focus:border-primary/50 transition-all"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pass" className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/60" />
                    <Input 
                      id="pass" 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-10 h-12 bg-white/5 border-white/10 focus:border-primary/50 transition-all"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full bg-primary text-primary-foreground font-black uppercase tracking-widest h-12 mt-4 hover:brightness-110" disabled={isLoading || success}>
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Authorize HQ"}
                </Button>
              </form>
            )}

            {error && (
              <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 animate-in fade-in slide-in-from-top-2">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-xs font-bold text-destructive-foreground">{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="bg-primary/10 border-primary/20 text-primary animate-in fade-in slide-in-from-top-2">
                <CheckCircle2 className="h-4 w-4" />
                <AlertTitle className="text-xs font-black uppercase tracking-tight">Access Verified</AlertTitle>
                <AlertDescription className="text-[10px] tracking-wide">Retrieving Member Engine...</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
