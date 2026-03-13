
"use client";

import { 
  Bell, 
  ChevronDown,
  Settings,
  LogOut,
  User,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";

export function DashboardNavbar() {
  const router = useRouter();

  const handleSignOut = () => {
    localStorage.removeItem('user_session');
    router.push('/');
  };

  return (
    <header className="h-20 border-b border-white/5 px-4 md:px-8 flex items-center justify-between sticky top-0 z-50 bg-background/80 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <div className="flex items-center gap-2 md:hidden">
          <Zap className="w-5 h-5 text-primary" />
          <span className="font-black text-xl italic uppercase tracking-tighter">CORE<span className="text-primary">FORCE</span></span>
        </div>
        <div className="hidden md:flex items-center gap-3">
          <Badge className="bg-primary/10 text-primary border-primary/30 rounded-full px-3 py-0.5 text-[10px] font-black uppercase tracking-widest">
            Elite Access
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-primary transition-colors group">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-background shadow-[0_0_10px_rgba(134,204,36,0.8)]" />
          <div className="absolute inset-0 bg-primary/10 rounded-full scale-0 group-hover:scale-100 transition-transform" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-3 px-2 md:px-4 hover:bg-white/5 rounded-2xl h-12 transition-all">
              <Avatar className="w-9 h-9 border-2 border-primary/20">
                <AvatarImage src="https://picsum.photos/seed/rahul/100/100" />
                <AvatarFallback className="bg-primary/10 text-primary font-bold">RJ</AvatarFallback>
              </Avatar>
              <div className="hidden md:block text-left">
                <p className="text-sm font-black text-foreground leading-none uppercase tracking-tight">Rahul Johnson</p>
                <p className="text-[10px] text-primary mt-1 font-bold uppercase tracking-widest">Gold Member</p>
              </div>
              <ChevronDown className="w-4 h-4 text-muted-foreground hidden md:block" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64 glass-card border-white/10 mt-2 p-2">
            <DropdownMenuLabel className="font-headline font-bold text-xs uppercase tracking-widest text-muted-foreground px-4 py-3">Member Portal</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-white/5" />
            <DropdownMenuItem className="cursor-pointer gap-3 rounded-xl py-3 focus:bg-primary/10 focus:text-primary font-bold text-xs uppercase transition-colors">
              <User className="w-4 h-4" /> My Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer gap-3 rounded-xl py-3 focus:bg-primary/10 focus:text-primary font-bold text-xs uppercase transition-colors">
              <Settings className="w-4 h-4" /> Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator className="bg-white/5" />
            <DropdownMenuItem 
              className="cursor-pointer text-rose-500 focus:text-rose-500 focus:bg-rose-500/10 gap-3 rounded-xl py-3 font-bold text-xs uppercase transition-colors"
              onClick={handleSignOut}
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
