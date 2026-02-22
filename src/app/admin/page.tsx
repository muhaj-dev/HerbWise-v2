import Link from "next/link";
import {
  LayoutDashboard,
  Bug,
  FlaskConical,
  Users,
  Star,
  Activity,
  Zap,
  HardDrive,
  Plus,
  ArrowRight,
} from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const stats = [
  { title: "Total Diseases", value: 45, icon: Bug, trend: "+3 this month", trendUp: true },
  { title: "Total Remedies", value: 128, icon: FlaskConical, trend: "+12 this month", trendUp: true },
  { title: "Total Users", value: 1247, icon: Users, trend: "+89 this month", trendUp: true },
  { title: "Total Reviews", value: 342, icon: Star, trend: "+24 this month", trendUp: true },
];

const recentActivity = [
  { action: "New remedy added", detail: "Turmeric (Curcuma longa)", time: "2 hours ago", type: "create" },
  { action: "Disease updated", detail: "Common Cold — added 2 symptoms", time: "4 hours ago", type: "update" },
  { action: "User registered", detail: "john@example.com", time: "6 hours ago", type: "user" },
  { action: "Review submitted", detail: "5★ review on Echinacea", time: "8 hours ago", type: "review" },
  { action: "Remedy updated", detail: "Lavender — updated dosage info", time: "1 day ago", type: "update" },
];

const quickActions = [
  { label: "Add New Disease", href: "/admin/diseases/new", icon: Bug },
  { label: "Add New Remedy", href: "/admin/remedies/new", icon: FlaskConical },
  { label: "View Analytics", href: "/admin", icon: Activity },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
        <p className="text-dark-400 mt-1">Welcome back, Dr. Green. Here&apos;s what&apos;s happening.</p>
      </div>

      {/* System Status */}
      <div className="flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
        <span className="text-sm text-dark-300">System Status: </span>
        <Badge variant="success">All Systems Operational</Badge>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 rounded-xl border border-surface-border bg-surface p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white">Recent Activity</h2>
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="space-y-4">
            {recentActivity.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 pb-4 border-b border-surface-border last:border-0 last:pb-0"
              >
                <div className="mt-0.5 h-8 w-8 rounded-lg bg-primary/10 flex items-center shrink-0 justify-center">
                  <Zap className="h-3.5 w-3.5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white">{item.action}</p>
                  <p className="text-xs text-dark-500">{item.detail}</p>
                </div>
                <span className="text-xs text-dark-500 shrink-0">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions + Storage */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="rounded-xl border border-surface-border bg-surface p-6">
            <h2 className="text-lg font-bold text-white mb-4">Quick Actions</h2>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className="flex items-center gap-3 rounded-lg border border-surface-border bg-surface-light px-4 py-3 text-sm text-dark-200 hover:border-primary/30 hover:text-white transition-colors group"
                >
                  <action.icon className="h-4 w-4 text-dark-400 group-hover:text-primary" />
                  {action.label}
                  <Plus className="h-3.5 w-3.5 text-dark-500 group-hover:text-primary ml-auto" />
                </Link>
              ))}
            </div>
          </div>

          {/* Storage */}
          <div className="rounded-xl border border-surface-border bg-surface p-6">
            <h2 className="text-lg font-bold text-white mb-4">Storage Usage</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-dark-400">Used</span>
                <span className="font-medium text-white">2.4 GB / 10 GB</span>
              </div>
              <div className="h-2 rounded-full bg-surface-lighter overflow-hidden">
                <div className="h-full w-[24%] rounded-full bg-primary" />
              </div>
              <div className="flex items-center gap-2 text-xs text-dark-500">
                <HardDrive className="h-3.5 w-3.5" />
                <span>7.6 GB available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

