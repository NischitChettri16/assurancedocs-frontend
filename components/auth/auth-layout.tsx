// src/components/auth/auth-layout.tsx

import React from "react";

interface Props {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export default function AuthLayout({
  title,
  subtitle,
  children,
}: Props) {
  return (
    <div className="min-h-screen bg-slate-950">

      <div className="grid min-h-screen lg:grid-cols-2">

        <div className="hidden lg:flex relative overflow-hidden items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700">

          <div className="absolute h-96 w-96 rounded-full bg-white/10 blur-3xl" />

          <div className="z-10 max-w-md text-white">

            <h1 className="text-5xl font-bold">
              AssuranceDocs AI
            </h1>

            <p className="mt-6 text-lg text-blue-100">
              Detect fraudulent certificates
              using OCR, AI validation and
              authenticity scoring.
            </p>

          </div>

        </div>

        <div className="flex items-center justify-center p-8">

          <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-2xl">

            <h2 className="text-3xl font-bold text-slate-900">
              {title}
            </h2>

            <p className="mt-2 text-slate-500">
              {subtitle}
            </p>

            <div className="mt-8">
              {children}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}