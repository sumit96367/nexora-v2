"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  Briefcase,
  MoreHorizontal,
} from "lucide-react";

const items = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/resume", label: "Resume", icon: FileText },
  { href: "/job-tracker", label: "Jobs", icon: Briefcase },
  { href: "/ai-mentor", label: "AI Mentor", icon: MessageSquare },
  { href: "/mentors", label: "More", icon: MoreHorizontal },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-[rgba(255,255,255,0.08)] bg-[rgba(10,10,15,0.92)] backdrop-blur-md px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
      <ul className="grid grid-cols-5 h-16">
        {items.map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`h-full min-h-[44px] min-w-[44px] flex flex-col items-center justify-center gap-1 p-2 ${
                  active ? "text-[#C9A84C]" : "text-[#7A7A8C]"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] uppercase tracking-wide">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
