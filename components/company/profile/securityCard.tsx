"use client";

import {
  Shield,
  KeyRound,
} from "lucide-react";

export default function SecurityCard({openChangePasswordModal}:{
  openChangePasswordModal:()=>void
}) {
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
        Security
      </h3>

      <div className="space-y-4">
        <div
          className="
            flex
            items-center
            justify-between
          "
        >
          <div className="flex items-center gap-3">
            <Shield
              size={18}
              className="
                text-green-600
              "
            />

            <span>
              Account Status
            </span>
          </div>

          <span
            className="
              rounded-full
              bg-green-100
              px-3
              py-1
              text-xs
              font-medium
              text-green-700
            "
          >
            Protected
          </span>
        </div>

        <button
          className="
            flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-xl
            border
            border-slate-200
            py-3
            font-medium
            hover:bg-slate-50
          "
          onClick={openChangePasswordModal}
        >
          <KeyRound size={18} />
          Change Password
        </button>
      </div>
    </div>
  );
}