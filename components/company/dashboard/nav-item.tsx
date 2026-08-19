"use client";

import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface NavItemProps {
  href: string;
  icon: LucideIcon;
  label: string;
  active?: boolean;
}

export default function NavItem({
  href,
  icon: Icon,
  label,
  active,
}: NavItemProps) {
  return (
    <Link
      href={href}
      className={`
        flex items-center gap-3
        rounded-xl px-4 py-3
        transition-all
        ${
          active
            ? "bg-blue-50 text-blue-600 font-medium"
            : "text-slate-600 hover:bg-slate-100"
        }
      `}
    >
      <Icon size={20} />
      <span>{label}</span>
    </Link>
  );
}