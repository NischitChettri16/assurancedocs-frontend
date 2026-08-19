"use client";

import { ShieldCheck, FileCheck, ScanSearch } from "lucide-react";

export default function Hero() {
return ( <section className="relative overflow-hidden bg-slate-50"> <div className="mx-auto max-w-7xl px-6 py-24">


    <div className="grid items-center gap-16 lg:grid-cols-2">

      {/* Left Side */}
      <div>

        <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm font-medium text-blue-600">
          <ShieldCheck size={16} />
          AI Powered Certificate Verification
        </div>

        <h1 className="mb-6 text-5xl font-extrabold leading-tight text-slate-900 lg:text-6xl">
          Verify
          <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
            {" "}Certificates{" "}
          </span>
          Instantly Using AI
        </h1>

        <p className="mb-8 max-w-xl text-lg text-slate-600">
          Detect forged certificates, validate authenticity,
          verify Coursera and Udemy credentials, and help
          HR teams reduce hiring fraud with AI.
        </p>

        <div className="flex flex-wrap gap-4">
          <button className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
            Start Verification
          </button>

          {/* <button className="rounded-xl border bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100">
            Book Demo
          </button> */}
        </div>

        {/* Stats */}
        {/* <div className="mt-12 grid grid-cols-3 gap-6">

          <div>
            <h3 className="text-3xl font-bold text-slate-900">
              10K+
            </h3>
            <p className="text-sm text-slate-500">
              Certificates Verified
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-slate-900">
              99.2%
            </h3>
            <p className="text-sm text-slate-500">
              Detection Accuracy
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-slate-900">
              50+
            </h3>
            <p className="text-sm text-slate-500">
              Organizations
            </p>
          </div>

        </div> */}
      </div>

      {/* Right Side */}
      <div className="relative">

        <div className="rounded-3xl border bg-white p-8 shadow-2xl">

          <div className="mb-6 flex items-center gap-3">
            <FileCheck className="text-green-500" />
            <span className="font-semibold">
              Verification Result
            </span>
          </div>

          <div className="space-y-4">

            <div className="rounded-xl bg-green-50 p-4">
              <p className="text-sm text-slate-500">
                Authenticity Score
              </p>

              <h2 className="text-4xl font-bold text-green-600">
                96%
              </h2>
            </div>

            <div className="rounded-xl border p-4">
              <p className="text-sm text-slate-500">
                Status
              </p>

              <p className="font-semibold text-green-600">
                GENUINE
              </p>
            </div>

            <div className="rounded-xl border p-4">
              <p className="text-sm text-slate-500">
                Platform
              </p>

              <p className="font-semibold">
                Coursera
              </p>
            </div>

            <div className="rounded-xl border p-4">
              <p className="text-sm text-slate-500">
                Course
              </p>

              <p className="font-semibold">
                Create a Profile and Network on LinkedIn
              </p>
            </div>

            <div className="rounded-xl border p-4">
              <div className="flex items-center gap-2">
                <ScanSearch size={18} />
                <span className="font-medium">
                  AI Validation Completed
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Background Glow */}
        <div className="absolute -right-10 -top-10 -z-10 h-72 w-72 rounded-full bg-blue-300 opacity-20 blur-3xl" />

        <div className="absolute -bottom-10 -left-10 -z-10 h-72 w-72 rounded-full bg-cyan-300 opacity-20 blur-3xl" />

      </div>
    </div>
  </div>
</section>


);
}
