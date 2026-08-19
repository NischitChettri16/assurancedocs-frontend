"use client";

import {
  Users,
  ShieldCheck,
  FileCheck,
} from "lucide-react";

interface Props {
  total_hrs: number;
  total_verifications: number;
}

export default function CompanyStatsCard({
  total_hrs,
  total_verifications,
}: Props) {
  return (
    <div
      className="
        rounded-3xl
        border border-slate-200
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
        "
      >
        Company Statistics
      </h3>

      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users
              size={20}
              className="text-blue-600"
            />
            <span>Total HRs</span>
          </div>

          <span className="font-semibold">
            {total_hrs}
          </span>
        </div>


        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileCheck
              size={20}
              className="text-purple-600"
            />
            <span>Verifications</span>
          </div>

          <span className="font-semibold">
            {total_verifications}
          </span>
        </div>
      </div>
    </div>
  );
}