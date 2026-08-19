"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2"
        >
          <div className="rounded-lg bg-blue-600 p-2 text-white">
            <ShieldCheck size={20} />
          </div>

          <div>
            <h1 className="text-lg font-bold text-slate-900">
              AssuranceDocs AI
            </h1>

            <p className="text-xs text-slate-500">
              Certificate Verification
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden gap-8 md:flex">
          <Link
            href="#features"
            className="
              text-sm
              font-medium
              text-slate-600
              transition
              hover:text-blue-600
            "
          >
            Features
          </Link>

          <Link
            href="#how-it-works"
            className="
              text-sm
              font-medium
              text-slate-600
              transition
              hover:text-blue-600
            "
          >
            How It Works
          </Link>

          <Link
            href="#contact"
            className="
              text-sm
              font-medium
              text-slate-600
              transition
              hover:text-blue-600
            "
          >
            Contact
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">

          {/* HR Login */}
          <Link
            href="/hr/login"
            className="
              hidden
              rounded-lg
              border
              border-slate-200
              bg-white
              px-4
              py-2
              text-sm
              font-medium
              text-slate-700
              transition
              hover:border-blue-500
              hover:text-blue-600
              md:block
            "
          >
            Login as HR
          </Link>

          {/* Company Admin Login */}
          <Link
            href="/company/login"
            className="
              hidden
              rounded-lg
              bg-slate-900
              px-4
              py-2
              text-sm
              font-medium
              text-white
              transition
              hover:bg-slate-800
              md:block
            "
          >
            Login as Company Admin
          </Link>

          {/* Register Company */}
          <Link
            href="/company/signup"
            className="
              rounded-lg
              bg-blue-600
              px-5
              py-2
              text-sm
              font-semibold
              text-white
              transition
              hover:bg-blue-700
            "
          >
            Register Company
          </Link>

        </div>

      </div>
    </header>
  );
}