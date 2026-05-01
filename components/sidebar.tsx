"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Bot,
  MessagesSquare,
  GitBranch,
  Radio,
  Brain,
  Terminal,
  Settings,
  Layers,
} from "lucide-react";

const navItems = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "AI Models", href: "/models/", icon: Layers },
  { name: "Chat", href: "/chat/", icon: MessagesSquare },
  { name: "Agents", href: "/agents/", icon: Bot },
  { name: "Sessions", href: "/sessions/", icon: MessagesSquare },
  { name: "Channels", href: "/channels/", icon: Radio },
  { name: "Memory", href: "/memory/", icon: Brain },
  { name: "Logs", href: "/logs/", icon: Terminal },
  { name: "Settings", href: "/settings/", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-[240px] border-r border-border/50 bg-card/50 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-4 py-5 border-b border-border/50">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center flex-shrink-0">
          <Layers className="w-4 h-4 text-slate-900" />
        </div>
        <span className="font-bold text-base tracking-tight text-slate-100">
          Kenan<span className="text-cyan">AI</span>
        </span>
      </div>

      <nav className="flex flex-col gap-1 px-2 py-4 flex-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer text-sm font-medium transition-all",
                isActive
                  ? "bg-cyan/10 border-l-2 border-cyan text-cyan"
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
              )}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-border/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-xs font-semibold text-white">
            KC
          </div>
          <div>
            <div className="text-sm font-medium text-slate-200">Khenneth Coby</div>
            <div className="text-xs text-muted-foreground">Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
