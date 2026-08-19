"use client";

import {
  ShieldCheck,
  FileCheck,
  AlertTriangle,
  XCircle,
} from "lucide-react";

interface Props {
  totalVerifications: number;
  genuine: number;
  suspicious: number;
  fraudulent: number;
}

export default function HRStatsCard({
  totalVerifications,
  genuine,
  suspicious,
  fraudulent,
}: Props) {

  return (
    <div
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
      "
    >

      <h3
        className="
          mb-6
          text-lg
          font-semibold
          text-slate-900
        "
      >
        Verification Statistics
      </h3>

      <div className="space-y-5">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">
            <ShieldCheck
              size={20}
              className="text-blue-600"
            />
            <span>Total Verifications</span>
          </div>

          <span className="font-semibold">
            {totalVerifications}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">
            <FileCheck
              size={20}
              className="text-emerald-600"
            />
            <span>Genuine</span>
          </div>

          <span className="font-semibold text-emerald-600">
            {genuine}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">
            <AlertTriangle
              size={20}
              className="text-amber-500"
            />
            <span>Suspicious</span>
          </div>

          <span className="font-semibold text-amber-600">
            {suspicious}
          </span>

        </div>

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">
            <XCircle
              size={20}
              className="text-red-500"
            />
            <span>Fraudulent</span>
          </div>

          <span className="font-semibold text-red-600">
            {fraudulent}
          </span>

        </div>

      </div>

    </div>
  );
}