"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarCheck,
  Clock,
  LayoutDashboard,
  Tags,
  UserRound,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = { label: string; href: string; icon: React.ElementType };

const navByRole: Record<string, NavItem[]> = {
  customer: [
    { label: "My Bookings", href: "/dashboard/customer", icon: CalendarCheck },
  ],
  technician: [
    { label: "Bookings", href: "/dashboard/technician/bookings", icon: CalendarCheck },
    {
      label: "Profile",
      href: "/dashboard/technician/profile",
      icon: UserRound,
    },
    {
      label: "Availability",  href: "/dashboard/technician/availability" , icon: Clock
    }
  ],
  admin: [
    { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Users", href: "/dashboard/admin/users", icon: Users },
    {
      label: "Bookings",
      href: "/dashboard/admin/bookings",
      icon: CalendarCheck,
    },
    { label: "Categories", href: "/dashboard/admin/categories", icon: Tags },
  ],
};

export function DashboardSidebar() {
  const pathname = usePathname();
  // "/dashboard/technician/profile" → "technician"
  const role = pathname.split("/")[2];
  const items = navByRole[role] ?? [];

  return (
    <aside className="border-b md:w-60 md:shrink-0 md:border-b-0 md:border-r">
      <p className="hidden px-4 pt-6 pb-2 text-xs font-semibold uppercase text-muted-foreground md:block">
        {role} dashboard
      </p>
      <nav className="flex gap-1 overflow-x-auto p-2 md:flex-col">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
