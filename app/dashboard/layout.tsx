"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Code2,
  ClipboardList,
  BookOpen,
  User,
  Sparkles,
  History,
  FileText,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/analyze", icon: Sparkles, label: "Analyze JD" },
  { href: "/dashboard/results", icon: FileText, label: "Results" },
  { href: "/dashboard/history", icon: History, label: "History" },
  { href: "/dashboard/practice", icon: Code2, label: "Practice" },
  { href: "/dashboard/assessments", icon: ClipboardList, label: "Assessments" },
  { href: "/dashboard/resources", icon: BookOpen, label: "Resources" },
  { href: "/dashboard/profile", icon: User, label: "Profile" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-[hsl(245,30%,15%)] border-r border-white/10">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center px-6 border-b border-white/10">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[hsl(245,58%,51%)] to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="text-lg font-semibold text-white">
                Placement Prep
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-4 py-6">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-[hsl(245,58%,51%)] text-white shadow-lg shadow-indigo-500/25"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="border-t border-white/10 p-4">
            <div className="flex items-center gap-3 rounded-lg bg-white/5 px-4 py-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[hsl(245,58%,51%)] to-purple-600 flex items-center justify-center text-white font-semibold">
                U
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  User Name
                </p>
                <p className="text-xs text-slate-400 truncate">
                  user@example.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/60 px-8 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">
            {navItems.find((item) => pathname.startsWith(item.href))?.label ||
              "Dashboard"}
          </h2>
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[hsl(245,58%,51%)] to-purple-600 flex items-center justify-center text-white font-semibold shadow-lg shadow-indigo-500/25">
              U
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8">{children}</div>
      </main>
    </div>
  );
}
