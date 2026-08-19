"use client";

import { Bell } from "lucide-react";
import { useRouter } from "next/navigation";

import { useAuthStore } from "@/store/auth.store";

export default function Topbar() {

  const router = useRouter();

  const user =
    useAuthStore(
      (state) => state.user
    );

  const fullName =
    `${user?.first_name ?? ""} ${user?.last_name ?? ""}`.trim();

  const initials =
    user?.first_name?.charAt(0)?.toUpperCase() ||
    user?.email?.charAt(0)?.toUpperCase() ||
    "U";

  return (
    <header
      className="
        flex
        h-20
        items-center
        justify-between
        border-b
        bg-white
        px-8
      "
    >

      <div>

        <h1
          className="
            text-2xl
            font-bold
          "
        >
          Dashboard
        </h1>

        <p
          className="
            text-sm
            text-slate-500
          "
        >
          Welcome back
        </p>

      </div>

      <div
        className="
          flex
          items-center
          gap-5
        "
      >

        {/* <button className="relative">

          <Bell size={22} />

          <span
            className="
              absolute
              -right-1
              -top-1
              h-2
              w-2
              rounded-full
              bg-red-500
            "
          />

        </button> */}

        <button
          onClick={() =>
            router.push(
              "/hr/dashboard/profile"
            )
          }
          className="
            flex
            items-center
            gap-3
            rounded-xl
            p-2
            transition
            hover:bg-slate-100
          "
        >

          {user?.profile_picture ? (

            <img
              src={
                user.profile_picture
              }
              alt="Profile"
              className="
                h-10
                w-10
                rounded-full
                object-cover
              "
            />

          ) : (

            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-full
                bg-blue-600
                font-semibold
                text-white
              "
            >
              {initials}
            </div>

          )}

          <div className="text-left">

            <p className="font-medium">
              {fullName ||
                "User"}
            </p>

            <p
              className="
                text-xs
                text-slate-500
              "
            >
              {user?.role?.replace(
                /_/g,
                " "
              ) || "Member"}
            </p>

          </div>

        </button>

      </div>

    </header>
  );
}