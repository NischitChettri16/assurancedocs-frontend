"use client";

import {
  LayoutDashboard,
  History,
  ShieldCheck,
  Upload,
  User,
  LogOut,
} from "lucide-react";

import NavItem from "./nav-item";
import Link from "next/link";

const items = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    href: "/company/dashboard",
  },
  {
    name: "Manage HR",
    icon: User,
    href: "/company/hr",
  },
   {
    name: "Verify Certificate",
    icon: Upload,
    href: "/company/verify",
  },
  {
    name: "History",
    icon: History,
    href: "/company/history",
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



  // <NavItem
  //         href="/company/dashboard"
  //         icon={LayoutDashboard}
  //         label="Dashboard"
  //       />

  //       <NavItem
  //         href="/company/hr"
  //         icon={Users}
  //         label="HR Management"
  //       />

  //       <NavItem
  //         href="/company/history"
  //         icon={History}
  //         label="Verification History"
  //       />

  //       <NavItem
  //         href="/company/billing"
  //         icon={Receipt}
  //         label="Billing"
  //       />

  //       <NavItem
  //         href="/dashboard/settings"
  //         icon={Settings}
  //         label="Settings"
  //       />