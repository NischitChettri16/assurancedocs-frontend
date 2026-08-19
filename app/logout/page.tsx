// app/logout/page.tsx

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import api from "@/lib/api";
import { useAuthStore } from "@/store/auth.store";

export default function LogoutPage() {

  const router = useRouter();

  const logout =
    useAuthStore(
      (state) => state.logout
    );

  useEffect(() => {

    const performLogout =
      async () => {

        try {

          await api.post(
            "/api/auth/logout/"
          );

        } catch (error) {

          console.error(
            "Logout error:",
            error
          );

        } finally {

          // Clear Zustand state
          logout();

          // Clear cookies
          document.cookie =
            "access_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

          document.cookie =
            "refresh_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

          document.cookie =
            "csrftoken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

          // Clear local/session storage if used
          localStorage.clear();
          sessionStorage.clear();

          router.replace(
            "/login"
          );
        }
      };

    performLogout();

  }, [logout, router]);

  return (
    <div
      className="
        flex
        min-h-screen
        items-center
        justify-center
      "
    >
      <div className="text-center">

        <div
          className="
            mx-auto
            mb-4
            h-10
            w-10
            animate-spin
            rounded-full
            border-4
            border-blue-600
            border-t-transparent
          "
        />

        <p className="text-slate-600">
          Logging out...
        </p>

      </div>
    </div>
  );
}