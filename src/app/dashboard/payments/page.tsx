
"use client";

import { useState } from "react";
import { 
  CircleDollarSign, 
  Check, 
  Zap, 
  Clock, 
  ShoppingCart,
  ShieldCheck,
  CreditCard,
  Loader2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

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
  const [loadingPlan, setLoadingPlan] = useState<number | null>(null);

  const handleRazorpayPayment = (plan: typeof plans[0]) => {
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

    // 1. Check if Key ID exists
    if (!keyId || keyId === "rzp_test_YOUR_KEY_ID") {
      console.error("Razorpay Key ID missing or using placeholder");
      toast({
        variant: "destructive",
        title: "CONFIGURATION ERROR",
        description: "Razorpay Key ID is not configured. Please check .env file.",
      });
      return;
    }

    // 2. Check if Razorpay SDK is loaded
    if (typeof window === "undefined" || !(window as any).Razorpay) {
      toast({
        variant: "destructive",
        title: "PAYMENT ERROR",
        description: "Razorpay secure module is still loading. Please wait 2 seconds and try again.",
      });
      return;
    }

    setLoadingPlan(plan.id);

    const options = {
      key: keyId,
      amount: plan.price * 100, // Amount in paise (1 INR = 100 paise)
      currency: "INR",
      name: "GYM FORCE",
      description: `Purchase ${plan.name} Membership`,
      image: "https://picsum.photos/seed/gymforce/200/200",
      handler: function (response: any) {
        toast({
          title: "PAYMENT SUCCESSFUL",
          description: `Transaction ID: ${response.razorpay_payment_id}. Your account is being upgraded.`,
          className: "bg-emerald-500 text-white font-black",
        });
        
        setTimeout(() => {
          window.location.href = "/dashboard";
        }, 2000);
      },
      prefill: {
        name: "Member Name",
        email: "member@gymforce.com",
        contact: "9999999999",
      },
      theme: {
        color: "#86CC24", // Primary Gym Force green
      },
      modal: {
        ondismiss: function() {
          setLoadingPlan(null);
        }
      }
    };

    try {
      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', function (response: any) {
        setLoadingPlan(null);
        console.error("Payment failure response:", response.error);
        toast({
          variant: "destructive",
          title: "PAYMENT FAILED",
          description: response.error.description || "The transaction could not be processed.",
        });
      });
      rzp.open();
    } catch (error) {
      console.error("Razorpay initiation error:", error);
      setLoadingPlan(null);
      toast({
        variant: "destructive",
        title: "GATEWAY ERROR",
        description: "Failed to connect to Razorpay. Check your internet connection.",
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
            <ShieldCheck className="w-3 h-3 text-primary" /> Secure Gateway • UPI & Cards Enabled
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="border-white/10 hover:bg-white/5 font-black uppercase text-xs">
            <CreditCard className="w-4 h-4 mr-2 text-primary" /> View History
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card key={plan.id} className={cn(
            "glass-card border-none relative overflow-hidden group hover:neon-border transition-all duration-500",
            plan.popular ? "bg-primary/10 border-primary/20" : ""
          )}>
            {plan.popular && (
              <div className="absolute top-0 right-0">
                <div className="bg-primary text-primary-foreground text-[8px] font-black uppercase px-3 py-1 rotate-45 translate-x-3 translate-y-1 shadow-2xl">
                  Best Value
                </div>
              </div>
            )}
            <CardHeader>
              <CardTitle className="text-xl font-black italic uppercase text-foreground group-hover:text-primary transition-colors">
                {plan.name}
              </CardTitle>
              <CardDescription className="flex items-center gap-2 text-primary font-bold">
                <Clock className="w-3 h-3" /> {plan.duration}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black text-foreground">₹{plan.price}</span>
                <span className="text-[10px] text-muted-foreground uppercase font-bold">/ Access Term</span>
              </div>
              
              <ul className="space-y-2">
                {plan.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-2 text-[11px] text-muted-foreground">
                    <Check className="w-3 h-3 text-primary mt-0.5 shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <Button 
                  className="w-full gradient-button gap-2 shadow-lg h-14 text-lg"
                  onClick={() => handleRazorpayPayment(plan)}
                  disabled={loadingPlan === plan.id}
                >
                  {loadingPlan === plan.id ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <ShoppingCart className="w-5 h-5" /> BUY NOW
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="glass-card border-none bg-primary/5 p-8 text-center max-w-2xl mx-auto">
        <CardContent className="p-0 space-y-4">
          <div className="flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest text-primary">
            <Zap className="w-5 h-5 animate-pulse" /> Razorpay Secure Transaction Protocol Active
          </div>
          <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest opacity-60 leading-relaxed">
            All membership contributions are processed via Razorpay's end-to-end encryption. 
            Digital receipts are dispatched to your registered network identity instantly upon redirection.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
