"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dumbbell, Key, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function LoginPage() {
  const router = useRouter();
  const [apiKey, setApiKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    // Simulate API verification
    setTimeout(() => {
      if (apiKey === 'GYM-123-ABC') {
        setSuccess(true);
        // Store session info (mock)
        localStorage.setItem('user_session', JSON.stringify({
          userName: "Rahul",
          membershipPlan: "Gold",
          expiryDate: "2026-12-10",
          joinDate: "2024-05-15"
        }));
        setTimeout(() => router.push('/dashboard'), 1500);
      } else {
        setError('Invalid API Key. Please check your credentials and try again.');
        setIsLoading(false);
      }
    }, 2000);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden font-body">
      {/* Neon Glow background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[160px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/5 rounded-full blur-[160px]" />
      
      <div className="z-10 w-full max-w-md px-4">
        <div className="flex flex-col items-center mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="p-4 bg-primary/10 rounded-3xl mb-4 border border-primary/20 shadow-[0_0_30px_rgba(134,204,36,0.2)]">
            <Dumbbell className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tighter text-neon">CORE<span className="text-primary">FORCE</span></h1>
          <p className="text-muted-foreground mt-2 font-medium tracking-widest uppercase text-[10px]">Elite Gym Member Access</p>
        </div>

        <Card className="glass-card shadow-2xl border-white/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
          
          <CardHeader className="space-y-1 pt-8">
            <CardTitle className="text-2xl font-headline font-bold text-center">Member Login</CardTitle>
            <CardDescription className="text-center">
              Enter your personal API Key to access your dashboard
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pb-8 space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="apiKey" className="text-xs uppercase tracking-widest font-bold text-muted-foreground">API Security Key</Label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/60" />
                  <Input 
                    id="apiKey" 
                    type="password" 
                    placeholder="Enter Key (e.g. GYM-123-ABC)" 
                    className="pl-10 h-12 bg-white/5 border-white/10 focus:border-primary/50 transition-all placeholder:text-muted-foreground/30"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    required
                  />
                </div>
              </div>

              {error && (
                <Alert variant="destructive" className="bg-destructive/10 border-destructive/20">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Login Failed</AlertTitle>
                  <AlertDescription className="text-xs">{error}</AlertDescription>
                </Alert>
              )}

              {success && (
                <Alert className="bg-primary/10 border-primary/20 text-primary">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <AlertTitle>Authenticated</AlertTitle>
                  <AlertDescription className="text-xs">Redirecting to your dashboard...</AlertDescription>
                </Alert>
              )}

              <Button 
                type="submit" 
                className="w-full gradient-button h-12 mt-4 text-base" 
                disabled={isLoading || success}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> Verifying Access
                  </div>
                ) : "Secure Sign In"}
              </Button>
            </form>
            
            <div className="pt-4 text-center">
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                Don't have a key? Contact gym management
              </p>
            </div>
          </CardContent>
        </Card>
        
        <p className="text-center text-[10px] text-muted-foreground/40 mt-12 uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} COREFORCE ATHLETICS. POWERED BY FITADMIN.
        </p>
      </div>
    </div>
  );
}
