"use client";

import Link from "next/link";
import {
  CreditCard,
  LayoutDashboard,
  LogIn,
  LogOut,
  Settings,
  User,
  UserRound,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { NavbarProps } from "@/lib/type";
import { logout } from "@/service/logout";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/service" },
  { label: "Settings", href: "#settings" },
];

const dashboardByRole: Record<string, string> = {
  CUSTOMER: "/dashboard/customer",
  TECHNICIAN: "/dashboard/technician",
  ADMIN: "/dashboard/admin",
};

export function Navbar({ user }: NavbarProps) {
  const dashboardHref = dashboardByRole[user.data?.user?.role] ?? "/";
  const router = useRouter();
  const handleUserMenuAction = async (action: string) => {
    if (action === "logout") {
      await logout();
      toast.success("you are logged out");
      router.push("/login");
    }
  };

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="text-base text-green-800 font-semibold tracking-tight">
            F i x-It-N o w
          </span>
        </Link>

        <Separator
          orientation="vertical"
          className="hidden h-6 my-auto sm:block"
        />

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 sm:flex"
        >
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground ${
                index === 0
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          {user.success ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="flex  items-center gap-2 rounded-lg p-1.5 pr-2 text-left ">
                <Avatar className="size-8 ">
                  <AvatarFallback className="bg-yellow-500 text-xs font-semibold  ">
                    {user.data?.user?.name?.charAt(0).toUpperCase() || (
                      <User className="size-5" />
                    )}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="font-normal">
                    <p className="text-sm font-medium">
                      {user.data?.user.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {user.data?.user.email}
                    </p>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <UserRound aria-hidden="true" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link className="flex gap-2" href={dashboardHref}>
                      <LayoutDashboard aria-hidden="true" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => handleUserMenuAction("logout")}
                >
                  <LogOut aria-hidden="true" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              className="bg-yellow-500 text-xs size-8 flex justify-center items-center rounded-full font-semibold  "
              href={"/login"}
            >
              <LogIn className="size-5"></LogIn>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
