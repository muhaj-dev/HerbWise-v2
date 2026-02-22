"use client";
// Client Component: needs interactivity for active route highlighting and collapse toggle

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Bug,
  FlaskConical,
  Users,
  Settings,
  Leaf,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/diseases", label: "Diseases", icon: Bug },
  { href: "/admin/remedies", label: "Remedies", icon: FlaskConical },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-surface-border bg-surface">
      {/* Logo */}
      <div className="flex items-center gap-2 px-6 py-6 border-b border-surface-border">
        <div className="rounded-lg bg-primary/10 p-2">
          <Leaf className="h-5 w-5 text-primary" />
        </div>
        <div>
          <span className="text-lg font-bold text-foreground">HerbalAdmin</span>
          <p className="text-xs text-muted">Manage Platform</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {sidebarLinks.map((link) => {
          const isActive =
            link.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted hover:text-foreground hover:bg-surface-light"
              )}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="border-t border-surface-border p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="h-9 w-9 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-sm font-bold text-primary">DG</span>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Dr. Green</p>
            <p className="text-xs text-muted">Super Admin</p>
          </div>
        </div>
        <button className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-sm text-muted hover:text-red-400 hover:bg-red-500/10 transition-colors">
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
