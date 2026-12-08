"use client";

import {
  Bookmark,
  Clock,
  Compass,
  MapPin,
  User,
} from "lucide-react";

export type NavTab = "discover" | "saved" | "schedule" | "qibla" | "account";

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  savedCount: number;
  selectedAreaLabel: string;
}

export function Sidebar({
  activeTab,
  onSelectTab,
  savedCount,
  selectedAreaLabel,
}: SidebarProps) {
  const navItems: {
    id: NavTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    {
      id: "discover",
      label: "Discover",
      icon: <MapPin className="h-4 w-4" />,
    },
    {
      id: "saved",
      label: "Saved",
      icon: <Bookmark className="h-4 w-4" />,
      badge: savedCount,
    },
    {
      id: "schedule",
      label: "Salah Schedule",
      icon: <Clock className="h-4 w-4" />,
    },
    {
      id: "qibla",
      label: "Qibla (291° WNW)",
      icon: <Compass className="h-4 w-4" />,
    },
    {
      id: "account",
      label: "Account",
      icon: <User className="h-4 w-4" />,
    },
  ];

  return (
    <aside className="flex w-full shrink-0 flex-col justify-between border-b border-slate-200 bg-white p-4 lg:w-64 lg:border-b-0 lg:border-r">
      <div>
        {/* Brand Header */}
        <div className="mb-6 flex items-center gap-3 px-2 pt-1">
          <img
            src="/logo.png"
            alt="Where to Pray? Logo"
            className="h-10 w-10 shrink-0 rounded-xl bg-emerald-50 object-contain p-0.5 shadow-sm ring-1 ring-emerald-200"
          />
          <div>
            <h1 className="text-base font-bold leading-tight text-slate-900">
              Where to Pray?
            </h1>
            <p className="text-[10px] font-bold tracking-wider text-emerald-700 uppercase">
              Davao del Norte Masjid Finder
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-row gap-1 overflow-x-auto pb-2 lg:flex-col lg:pb-0">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-emerald-50 font-semibold text-emerald-900"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className={
                      isActive ? "text-emerald-700" : "text-slate-400"
                    }
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </span>
                {typeof item.badge === "number" && (
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Current Salah Widget */}
      <div className="mt-4 hidden rounded-2xl bg-emerald-950 p-4 text-white shadow-md lg:block">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 font-medium text-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Current Salah
          </span>
          <span className="font-bold tracking-wider text-amber-300">ASR</span>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">
            3:18 <span className="text-xs font-semibold text-emerald-200">PM</span>
          </div>
          <span className="rounded-lg bg-emerald-900/90 px-2.5 py-1 text-[11px] font-medium text-emerald-100">
            {selectedAreaLabel}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-emerald-900 pt-2.5 text-xs text-emerald-200">
          <span>
            Next: <strong className="text-white">Maghrib</strong>
          </span>
          <span className="font-semibold text-white">5:52 PM</span>
        </div>
      </div>
    </aside>
  );
}
