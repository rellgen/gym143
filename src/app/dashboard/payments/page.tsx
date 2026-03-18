"use client";

import { useState, useEffect } from "react";
import { 
  CircleDollarSign, 
  Check, 
  Zap, 
  Clock, 
  ShoppingCart,
  ShieldCheck,
  CreditCard,
  Loader2,
  AlertCircle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { collection, doc, setDoc, updateDoc } from "firebase/firestore";

const plans = [
  { 
    id: 1, 
    name: "Elite Monthly", 
    price: 1499, 
    duration: "30 Days", 
    benefits: ["24/7 Access", "1 Free Trainer Session", "Locker Room Access"], 
    popular: false 
  },
  { 
    id: 2, 
    name: "Sprint 3-Month", 
    price: 3999, 
    duration: "90 Days", 
    benefits: ["Priority Booking", "Nutrition Guide", "Pool Access"], 
    popular: true 
  },
  { 
    id: 3, 
    name: "Immortal Yearly", 
    price: 10999, 
    duration: "365 Days", 
    benefits: ["VIP Lounge", "Unlimited Training", "Free Supplements"], 
    popular: false 
  },
];

export default function PaymentsPage() {
  const { toast } = useToast();
  const firestore = useFirestore();
  const [loadingPlan, setLoadingPlan] = useState<number | null>(null);
  const [user, setUser] = useState<any>(null);

  // Fetch real-time Razorpay settings from cloud
  const settingsRef = useMemoFirebase(() => doc(firestore, "settings", "global"), [firestore]);
  const { data: cloudSettings, isLoading: isSettingsLoading } = useDoc(settingsRef);

  useEffect(() => {
    const sessionStr = localStorage.getItem('user_session');
    if (sessionStr) {
      setUser(JSON.parse(sessionStr));
    }
  }, []);

  const handleRazorpayPayment = (plan: typeof plans[0]) => {
    // Priority 1: Cloud settings from Admin Panel
    // Priority 2: .env fallback
    const keyId = cloudSettings?.razorpayKeyId || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

    if (!keyId || keyId === "rzp_test_YOUR_KEY_ID") {
      toast({
        variant: "destructive",
        title: "GATEWAY OFFLINE",
        description: "Razorpay Key ID is not configured in HQ Settings.",
      });
      return;
    }

    if (typeof window === "undefined" || !(window as any).Razorpay) {
      toast({
        variant: "destructive",
        title: "LOADING GATEWAY",
        description: "Payment module still loading. Try again in 2 seconds.",
      });
      return;
    }

    setLoadingPlan(plan.id);

    const options = {
      key: keyId,
      amount: plan.price * 100,
      currency: "INR",
      name: cloudSettings?.brandName || "GYM FORCE",
      description: `Upgrade to ${plan.name}`,
      image: "https://picsum.photos/seed/gymforce/200/200",
      handler: async function (response: any) {
        if (user?.id) {
          try {
            const paymentId = response.razorpay_payment_id || crypto.randomUUID();
            const paymentRef = doc(firestore, "members", user.id, "payments", paymentId);
            
            await setDoc(paymentRef, {
              id: paymentId,
              planName: plan.name,
              amount: plan.price,
              date: new Date().toISOString(),
              status: "Paid",
              transactionId: response.razorpay_payment_id
            });

            const memberRef = doc(firestore, "members", user.id);
            const newExpiry = new Date();
            const daysToAdd = plan.id === 1 ? 30 : plan.id === 2 ? 90 : 365;
            newExpiry.setDate(newExpiry.getDate() + daysToAdd);

            await updateDoc(memberRef, {
              plan: plan.name,
              type: plan.name,
              expiryDate: newExpiry.toISOString().split('T')[0],
              updatedAt: new Date().toISOString()
            });

            const updatedSession = { 
              ...user, 
              membershipPlan: plan.name, 
              expiryDate: newExpiry.toISOString().split('T')[0] 
            };
            localStorage.setItem('user_session', JSON.stringify(updatedSession));

          } catch (e) {
            console.error("Cloud sync failed:", e);
          }
        }

        toast({
          title: "PAYMENT SUCCESS",
          description: "Your membership has been upgraded instantly.",
          className: "bg-primary text-primary-foreground font-black uppercase italic",
        });
        
        setTimeout(() => {
          window.location.href = "/dashboard";
        }, 2000);
      },
      prefill: {
        name: user?.userName || "Member",
        email: "member@gymforce.com",
        contact: user?.phone || "9999999999",
      },
      theme: { color: cloudSettings?.primaryColor || "#86CC24" },
      modal: { ondismiss: () => setLoadingPlan(null) }
    };

    try {
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      setLoadingPlan(null);
      toast({
        variant: "destructive",
        title: "GATEWAY ERROR",
        description: "Could not initialize Razorpay checkout.",
      });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline font-black text-foreground tracking-tight uppercase italic">
            Finance <span className="text-primary">Registry</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-[10px] uppercase font-black tracking-widest flex items-center gap-2">
            <ShieldCheck className="w-3 h-3 text-primary" /> Cloud Secure • Real-Time Config Active
          </p>
        </div>
        <div className="flex items-center gap-3">
          {isSettingsLoading ? (
            <Loader2 className="w-4 h-4 text-primary animate-spin" />
          ) : (
            <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-1 font-black uppercase tracking-widest text-[10px]">
              {cloudSettings?.razorpayKeyId ? "Live Gateway Active" : "Using Local Gateway"}
            </Badge>
          )}
        </div>
      </div>

      {!cloudSettings?.razorpayKeyId && !isSettingsLoading && (
        <Alert variant="destructive" className="bg-destructive/10 border-destructive/20 rounded-2xl">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle className="text-xs font-black uppercase">Configuration Missing</AlertTitle>
          <AlertDescription className="text-[10px] uppercase font-bold opacity-70">
            HQ Admin must configure the Razorpay Key in System Settings for payments to work.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card key={plan.id} className={cn(
            "glass-card border-none relative overflow-hidden group hover:neon-border transition-all duration-500 rounded-[2rem]",
            plan.popular ? "bg-primary/10 border-primary/20" : ""
          )}>
            {plan.popular && (
              <div className="absolute top-0 right-0">
                <div className="bg-primary text-primary-foreground text-[8px] font-black uppercase px-3 py-1 rotate-45 translate-x-3 translate-y-1 shadow-2xl">
                  Best Value
                </div>
              </div>
            )}
            <CardHeader className="p-8">
              <CardTitle className="text-2xl font-black italic uppercase text-foreground group-hover:text-primary transition-colors">
                {plan.name}
              </CardTitle>
              <CardDescription className="flex items-center gap-2 text-primary font-bold">
                <Clock className="w-3 h-3" /> {plan.duration}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 pt-0 space-y-6">
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black text-foreground">₹{plan.price}</span>
                <span className="text-[10px] text-muted-foreground uppercase font-bold">/ Access Term</span>
              </div>
              
              <ul className="space-y-3">
                {plan.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="pt-6">
                <Button 
                  className="w-full gradient-button gap-2 shadow-lg h-16 text-xl rounded-2xl"
                  onClick={() => handleRazorpayPayment(plan)}
                  disabled={loadingPlan === plan.id || isSettingsLoading}
                >
                  {loadingPlan === plan.id ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <>
                      <ShoppingCart className="w-6 h-6" /> BUY NOW
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card border-none bg-primary/5 p-8 text-center max-w-2xl mx-auto rounded-[2rem]">
        <CardContent className="p-0 space-y-4">
          <div className="flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest text-primary">
            <Zap className="w-5 h-5 animate-pulse" /> End-to-End Cloud Synchronization
          </div>
          <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest opacity-60 leading-relaxed">
            All transactions are broadcasted to the HQ Registry in real-time. 
            Branding and gateway parameters are managed globally by System Config.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
