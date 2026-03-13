"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Dumbbell, 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  CalendarCheck, 
  BicepsFlexed, 
  CircleDollarSign, 
  BarChart3, 
  FileText, 
  Settings,
  LogOut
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
  { icon: Users, label: "Members", href: "/dashboard/members" },
  { icon: CreditCard, label: "Membership Plans", href: "/dashboard/plans" },
  { icon: CalendarCheck, label: "Attendance", href: "/dashboard/attendance" },
  { icon: BicepsFlexed, label: "Workout Plans", href: "/dashboard/workouts" },
  { icon: CircleDollarSign, label: "Payments", href: "/dashboard/payments" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
  { icon: FileText, label: "Reports", href: "/dashboard/reports" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r border-white/5 sidebar-gradient">
      <SidebarHeader className="h-16 flex items-center px-6">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="p-1.5 bg-primary/20 rounded-lg border border-primary/20">
            <Dumbbell className="w-6 h-6 text-primary" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-foreground">
            FitAdmin
          </span>
        </Link>
      </SidebarHeader>
      
      <SidebarSeparator className="bg-white/5 mx-6" />
      
      <SidebarContent className="px-4 py-6">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton 
                asChild 
                isActive={pathname === item.href}
                className={cn(
                  "h-11 px-4 rounded-xl transition-all duration-200 group",
                  pathname === item.href 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                )}
              >
                <Link href={item.href} className="flex items-center gap-3 w-full">
                  <item.icon className={cn(
                    "w-5 h-5",
                    pathname === item.href ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary"
                  )} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <SidebarSeparator className="bg-white/5 mb-4" />
        <SidebarMenuButton 
          asChild 
          className="h-11 px-4 rounded-xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
        >
          <Link href="/" className="flex items-center gap-3 w-full">
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </Link>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}
