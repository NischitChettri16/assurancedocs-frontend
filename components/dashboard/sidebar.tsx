// src/components/dashboard/sidebar.tsx

"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Upload,
  History,
  Settings,
  CreditCard,
  ShieldCheck,
  LogOut,
} from "lucide-react";

const items = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    href: "/hr/dashboard",
  },
  {
    name: "Verify Certificate",
    icon: Upload,
    href: "/hr/dashboard/verify-certificate",
  },
  {
    name: "History",
    icon: History,
    href: "/hr/dashboard/history",
  },
  {
    name: "LogOut",
    icon: LogOut,
    href: "/logout",
  },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-72 border-r bg-slate-950 text-white lg:block">

      <div className="flex h-20 items-center border-b border-slate-800 px-8">

        <ShieldCheck
          size={32}
          className="text-blue-500"
        />

        <span className="ml-3 text-xl font-bold">
          AssuranceDocs AI
        </span>

      </div>

      <nav className="p-6">

        <ul className="space-y-2">

          {items.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-slate-800"
                >
                  <Icon size={20} />
                  {item.name}
                </Link>
              </li>
            );
          })}

        </ul>

      </nav>

    </aside>
  );
}