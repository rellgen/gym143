"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Dumbbell, 
  LayoutDashboard, 
  User, 
  CreditCard, 
  CalendarCheck, 
  BicepsFlexed, 
  CircleDollarSign, 
  LogOut,
  Bell,
  Settings
} from "lucide-react";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem,
  SidebarSeparator
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: User, label: "Membership", href: "/dashboard/membership" },
  { icon: BicepsFlexed, label: "Workout Plan", href: "/dashboard/workouts" },
  { icon: CalendarCheck, label: "Attendance", href: "/dashboard/attendance" },
  { icon: CircleDollarSign, label: "Payments", href: "/dashboard/payments" },
  { icon: Settings, label: "Profile Settings", href: "/dashboard/profile" },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r border-white/5 sidebar-gradient">
      <SidebarHeader className="h-20 flex items-center px-6">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-2xl border border-primary/20 shadow-[0_0_20px_rgba(134,204,36,0.2)]">
            <Dumbbell className="w-6 h-6 text-primary" />
          </div>
          <span className="font-headline font-black text-2xl tracking-tighter text-foreground text-neon uppercase italic">
            CORE<span className="text-primary">FORCE</span>
          </span>
        </Link>
      </SidebarHeader>
      
      <SidebarSeparator className="bg-white/5 mx-6" />
      
      <SidebarContent className="px-4 py-8">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton 
                asChild 
                isActive={pathname === item.href}
                className={cn(
                  "h-12 px-4 rounded-2xl transition-all duration-300 group",
                  pathname === item.href 
                    ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(134,204,36,0.3)]" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-primary"
                )}
              >
                <Link href={item.href} className="flex items-center gap-4 w-full">
                  <item.icon className={cn(
                    "w-5 h-5",
                    pathname === item.href ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary transition-colors"
                  )} />
                  <span className="font-bold uppercase tracking-tight text-xs">{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <div className="p-4 rounded-2xl bg-white/5 mb-6 border border-white/5">
          <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mb-1">Status</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(134,204,36,0.8)]" />
            <span className="text-xs font-bold text-foreground">Member Active</span>
          </div>
        </div>
        
        <SidebarSeparator className="bg-white/5 mb-4" />
        <SidebarMenuButton 
          asChild 
          className="h-12 px-4 rounded-2xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all group"
        >
          <Link href="/" className="flex items-center gap-4 w-full">
            <LogOut className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
            <span className="font-bold uppercase tracking-tight text-xs">Sign Out</span>
          </Link>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}
