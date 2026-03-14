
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
    if (!db) {
      setError("Cloud services not initialized. Please refresh.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    
    // Normalize key: Trim whitespace and convert to uppercase to match generated format
    const normalizedKey = apiKey.trim().toUpperCase();
    
    try {
      // Query Firestore for the member with this exact API Key
      const membersRef = collection(db, "members");
      const q = query(membersRef, where("apiKey", "==", normalizedKey));
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const memberDoc = querySnapshot.docs[0];
        const member = memberDoc.data();
        
        // Use expiryDate (standardized field)
        const expiryDateStr = member.expiryDate || member.expiry;
        
        if (!expiryDateStr) {
          setError('CRITICAL: No expiry data found for this key. Contact HQ.');
          setIsLoading(false);
          return;
        }

        const expiry = new Date(expiryDateStr);
        const today = new Date();
        const isActive = expiry > today;

        if (isActive) {
          setSuccess(true);
          // Store session data for real-time dashboard display
          localStorage.setItem('user_session', JSON.stringify({
            role: 'member',
            userName: member.name,
            membershipPlan: member.type || "Gold",
            expiryDate: expiryDateStr,
            phone: member.phone || "N/A",
            age: member.age || "N/A",
            id: memberDoc.id,
          }));
          
          setTimeout(() => router.push('/dashboard'), 1000);
        } else {
          setError(`ACCESS DENIED: Membership expired on ${expiryDateStr}.`);
        }
      } else {
        setError('UNAUTHORIZED: No matching key found in Cloud Registry.');
      }
    } catch (err: any) {
      console.error("Login Error:", err);
      setError(`CLOUD ERROR: ${err.message || "Failed to verify credentials."}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    setTimeout(() => {
      // Hardcoded admin credentials for prototype demonstration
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
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden font-body">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[160px]" />
      
      <div className="absolute top-6 right-6 z-50">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 shadow-[0_0_15px_rgba(134,204,36,0.1)]">
              <Menu className="w-5 h-5 text-primary" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="glass-card border-white/10 w-52 p-2">
            <DropdownMenuItem onClick={() => { setView('client'); setError(null); }} className="cursor-pointer gap-3 py-3 font-black uppercase text-[10px] tracking-widest rounded-xl hover:bg-primary/10">
              <Key className="w-4 h-4 text-primary" /> Member Portal
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => { setView('admin'); setError(null); }} className="cursor-pointer gap-3 py-3 font-black uppercase text-[10px] tracking-widest text-primary rounded-xl hover:bg-primary/10">
              <ShieldCheck className="w-4 h-4" /> Admin Headquarters
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="z-10 w-full max-w-md px-4">
        <div className="flex flex-col items-center mb-10 animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="p-5 bg-primary/10 rounded-[2.5rem] mb-5 border border-primary/20 shadow-[0_0_40px_rgba(134,204,36,0.2)]">
            <Dumbbell className="w-14 h-14 text-primary" />
          </div>
          <h1 className="text-5xl font-headline font-black text-foreground tracking-tighter text-neon uppercase italic">CORE<span className="text-primary">FORCE</span></h1>
          <p className="text-muted-foreground mt-3 font-black tracking-widest uppercase text-[10px] opacity-80">
            {view === 'admin' ? 'Restricted Access • Admin HQ' : 'Elite Access • Cloud Key Verification'}
          </p>
        </div>

        <Card className="glass-card shadow-2xl border-white/5 relative overflow-hidden p-1">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
          
          <CardHeader className="space-y-2 pt-10 text-center">
            <CardTitle className="text-3xl font-headline font-black uppercase tracking-tighter italic">
              {view === 'admin' ? 'HQ Login' : 'Enter Key'}
            </CardTitle>
            <CardDescription className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              {view === 'admin' 
                ? 'Identify for Command Center Entry' 
                : 'Input your Cloud API Security Key'}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pb-10 space-y-5 px-8">
            {view === 'client' ? (
              <form onSubmit={handleClientLogin} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="apiKey" className="text-[10px] uppercase tracking-widest font-black text-muted-foreground ml-1">API Security Key</Label>
                  <div className="relative">
                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/40" />
                    <Input 
                      id="apiKey" 
                      type="text" 
                      placeholder="GYM-XXXXXXXX" 
                      className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl focus:border-primary/50 transition-all font-mono uppercase text-lg tracking-widest text-primary font-bold"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full gradient-button h-14 mt-4 rounded-2xl text-lg" disabled={isLoading || success}>
                  {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Verify Cloud Key"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleAdminLogin} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[10px] uppercase tracking-widest font-black text-muted-foreground ml-1">HQ Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/40" />
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="admin@coreforce.gym" 
                      className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl focus:border-primary/50 transition-all text-base"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pass" className="text-[10px] uppercase tracking-widest font-black text-muted-foreground ml-1">Security Code</Label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/40" />
                    <Input 
                      id="pass" 
                      type="password" 
                      placeholder="••••••••" 
                      className="pl-12 h-14 bg-white/5 border-white/10 rounded-2xl focus:border-primary/50 transition-all text-base"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full bg-primary text-primary-foreground font-black uppercase tracking-widest h-14 mt-4 rounded-2xl text-lg hover:brightness-110 shadow-[0_0_30px_rgba(134,204,36,0.3)] transition-all" disabled={isLoading || success}>
                  {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Authorize Entry"}
                </Button>
              </form>
            )}

            {error && (
              <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 animate-in fade-in slide-in-from-top-2 rounded-xl">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-[10px] font-black uppercase text-destructive-foreground">{error}</AlertDescription>
              </Alert>
            )}

            {success && (
              <Alert className="bg-primary/10 border-primary/20 text-primary animate-in fade-in slide-in-from-top-2 rounded-xl">
                <CheckCircle2 className="h-4 w-4" />
                <AlertTitle className="text-[10px] font-black uppercase tracking-tight">Cloud Authenticated</AlertTitle>
                <AlertDescription className="text-[10px] font-bold">Synchronizing Member Hub...</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
