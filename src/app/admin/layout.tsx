
"use client";

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { DashboardNavbar } from "@/components/layout/dashboard-navbar";
import { 
  Users, 
  BarChart3, 
  Settings, 
  LogOut, 
  LayoutDashboard,
  Bell,
  ShieldCheck,
  CreditCard,
  Key
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarFooter
} from "@/components/ui/sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const adminMenuItems = [
    { icon: LayoutDashboard, label: "HQ Dashboard", href: "/admin/dashboard" },
    { icon: Users, label: "Manage Members", href: "/admin/members" },
    { icon: Key, label: "API Keys", href: "/admin/api-keys" },
    { icon: CreditCard, label: "Membership Plans", href: "/admin/plans" },
    { icon: BarChart3, label: "Revenue Stats", href: "/admin/analytics" },
    { icon: Settings, label: "System Config", href: "/admin/settings" },
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background font-body">
        {/* Admin Sidebar */}
        <Sidebar className="border-r border-white/5 sidebar-gradient">
          <SidebarHeader className="h-20 flex items-center px-6">
            <Link href="/admin/dashboard" className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 rounded-2xl border border-primary/40 shadow-[0_0_20px_rgba(134,204,36,0.3)]">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <span className="font-headline font-black text-xl tracking-tighter text-foreground text-neon uppercase italic">
                ADMIN<span className="text-primary">CORE</span>
              </span>
            </Link>
          </SidebarHeader>
          <SidebarSeparator className="bg-white/5 mx-6" />
          <SidebarContent className="px-4 py-8">
            <SidebarMenu>
              {adminMenuItems.map((item) => (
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
            <SidebarMenuButton asChild className="h-12 px-4 rounded-2xl text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-all">
              <Link href="/" className="flex items-center gap-4 w-full">
                <LogOut className="w-5 h-5" />
                <span className="font-bold uppercase tracking-tight text-xs">Exit HQ</span>
              </Link>
            </SidebarMenuButton>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex flex-col flex-1 overflow-hidden">
          <DashboardNavbar />
          <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 space-y-6">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
