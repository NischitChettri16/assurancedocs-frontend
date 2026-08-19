"use client";

import {
  UserRound,
} from "lucide-react";

interface Props {
  profile: any;
}

export default function HRProfileHeader({
  profile,
}: Props) {

  const name =
    `${profile?.first_name ?? ""} ${
      profile?.last_name ?? ""
    }`.trim();

  return (
    <div
      className="
        flex
        items-center
        gap-4
      "
    >

      <div
        className="
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-2xl
          bg-blue-100
        "
      >
        <UserRound
          size={24}
          className="text-blue-600"
        />
      </div>

      <div>

        <h1
          className="
            text-3xl
            font-bold
            text-slate-900
          "
        >
          HR Profile
        </h1>

        <p
          className="
            mt-1
            text-slate-500
          "
        >
          Manage your account and profile
          information
          {name
            ? ` · ${name}`
            : ""}
        </p>

      </div>

    </div>
  );
}