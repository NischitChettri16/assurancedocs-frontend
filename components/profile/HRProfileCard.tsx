"use client";

import {
  UserRound,
  Mail,
  Phone,
  Building2,
  Pencil,
} from "lucide-react";

interface Props {
  profile: any;
  onEdit: () => void;
}

export default function HRProfileCard({
  profile,
  onEdit,
}: Props) {

  const fullName =
    `${profile?.first_name ?? ""} ${
      profile?.last_name ?? ""
    }`.trim();

    const picturePreview=process.env.NEXT_PUBLIC_API_URL+profile?.profile_image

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

      <div
        className="
          flex
          flex-col
          gap-6
          md:flex-row
          md:items-center
        "
      >

        {/* Profile image */}
        <div
          className="
            flex
            h-24
            w-24
            shrink-0
            items-center
            justify-center
            overflow-hidden
            rounded-2xl
            bg-blue-100
          "
        >
          {profile?.profile_image ? (
            <img
              src={picturePreview}
              alt={fullName || "HR User"}
              className="
                h-full
                w-full
                object-cover
              "
            />
          ) : (
            <UserRound
              size={42}
              className="text-blue-600"
            />
          )}
        </div>

        {/* Profile information */}
        <div className="flex-1">

          <h2
            className="
              text-2xl
              font-bold
              text-slate-900
            "
          >
            {fullName || "HR User"}
          </h2>

          <p
            className="
              mt-1
              text-sm
              text-slate-500
            "
          >
            Human Resources
          </p>

          <span
            className="
              mt-3
              inline-flex
              rounded-full
              bg-emerald-100
              px-3
              py-1
              text-xs
              font-semibold
              text-emerald-700
            "
          >
            {profile?.is_active
              ? "Active"
              : "Inactive"}
          </span>

        </div>

        {/* Edit button */}
        <button
          type="button"
          onClick={onEdit}
          className="
            flex
            items-center
            justify-center
            gap-2
            rounded-xl
            bg-blue-600
            px-4
            py-2.5
            text-sm
            font-semibold
            text-white
            transition
            hover:bg-blue-700
          "
        >
          <Pencil size={17} />
          Edit Profile
        </button>

      </div>

      {/* Details */}
      <div
        className="
          mt-8
          grid
          gap-4
          md:grid-cols-2
        "
      >

        {/* Email */}
        <div
          className="
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-slate-200
            p-4
          "
        >
          <Mail
            size={19}
            className="text-blue-600"
          />

          <div>
            <p className="text-xs text-slate-500">
              Email
            </p>

            <p className="text-sm font-medium">
              {profile?.email || "-"}
            </p>
          </div>
        </div>

        {/* Phone */}
        <div
          className="
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-slate-200
            p-4
          "
        >
          <Phone
            size={19}
            className="text-green-600"
          />

          <div>
            <p className="text-xs text-slate-500">
              Phone
            </p>

            <p className="text-sm font-medium">
              {profile?.phone || "-"}
            </p>
          </div>
        </div>

        {/* Company */}
        <div
          className="
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-slate-200
            p-4
            md:col-span-2
          "
        >
          <Building2
            size={19}
            className="text-purple-600"
          />

          <div>
            <p className="text-xs text-slate-500">
              Company
            </p>

            <p className="text-sm font-medium">
              {profile?.company?.name || "-"}
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}