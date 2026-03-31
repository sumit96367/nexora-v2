"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, PenBox, GraduationCap, Users } from "lucide-react";

export function AppSidebar() {
  const pathname = usePathname();

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, label: "Insights" },
    { href: "/resume", icon: FileText, label: "Resume" },
    { href: "/ai-cover-letter", icon: PenBox, label: "Cover Letter" },
    { href: "/agent", icon: GraduationCap, label: "Interview" },
    { href: "/mentors", icon: Users, label: "Mentors" },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-[240px] flex-col fixed left-0 top-0 bottom-0 sidebar-prevent-overlap pt-[88px] pb-6 px-4 bg-[var(--bg-surface)] border-r border-[var(--border-default)] z-40">
        <nav className="flex-1 flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive 
                    ? "bg-[var(--accent-gold-muted)] text-[var(--accent-gold)] font-medium" 
                    : "text-[var(--text-muted)] hover:bg-[rgba(255,255,255,0.03)] hover:text-[#F0EFE9]"
                  }
                `}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#111119] border-t border-[rgba(255,255,255,0.07)] z-50 flex items-center justify-around px-2 pb-safe">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors
                ${isActive ? "text-[#C9A84C]" : "text-[#7A7A8C]"}
              `}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[0.6rem] uppercase tracking-wider font-semibold">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
