"use client";

import {
  Shield,
  KeyRound,
} from "lucide-react";

interface Props {
  onChangePassword: () => void;
}

export default function SecurityCard({
  onChangePassword,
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

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <Shield
              size={19}
              className="text-emerald-600"
            />

            <span>
              Account Status
            </span>

          </div>

          <span
            className="
              rounded-full
              bg-emerald-100
              px-3
              py-1
              text-xs
              font-medium
              text-emerald-700
            "
          >
            Protected
          </span>

        </div>

        <button
          onClick={onChangePassword}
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
            transition
            hover:bg-slate-50
          "
        >
          <KeyRound size={18} />

          Change Password
        </button>

      </div>

    </div>
  );
}