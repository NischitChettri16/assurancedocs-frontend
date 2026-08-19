"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  usePathname,
  useRouter,
} from "next/navigation";

import { useAuthStore } from "@/store/auth.store";

export default function RouteGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const {
    user,
    isAuthenticated,
  } = useAuthStore();

  const [hydrated, setHydrated] =
    useState(false);

  const [checking, setChecking] =
    useState(true);

  // --------------------------------
  // Wait for Zustand persistence
  // --------------------------------

  useEffect(() => {

    const unsub =
      useAuthStore.persist.onFinishHydration(
        () => {
          setHydrated(true);
        }
      );

    if (
      useAuthStore.persist.hasHydrated()
    ) {
      setHydrated(true);
    }

    return unsub;

  }, []);

  // --------------------------------
  // Route protection
  // --------------------------------

  useEffect(() => {

    if (!hydrated) {
      return;
    }

    setChecking(true);

    // --------------------------------
    // Public routes
    // --------------------------------

    const publicRoutes = [
      "/",
      "/company/login",
      "/hr/login",
      "/company/signup",
      "/company/otp",
      "/company/verify",
      "/logout",
    ];

    const isPublicRoute =
      publicRoutes.some(
        (route) =>
          pathname === route ||
          pathname.startsWith(
            `${route}/`
          )
      );

    // --------------------------------
    // Not authenticated
    // --------------------------------

    if (
      !isAuthenticated ||
      !user
    ) {

      if (isPublicRoute) {
        setChecking(false);
        return;
      }

      router.replace(
        "/company/login"
      );

      return;
    }

    // --------------------------------
    // COMPANY ADMIN
    // --------------------------------

    if (
      user.role === "COMPANY_ADMIN"
    ) {

      // Don't allow admin to access
      // HR routes
      if (
        pathname === "/hr" ||
        pathname.startsWith("/hr/")
      ) {

        router.replace(
          "/company/dashboard"
        );

        return;
      }

      // Don't allow logged-in admin
      // to access landing page
      if (pathname === "/") {

        router.replace(
          "/company/dashboard"
        );

        return;
      }

      // Don't allow logged-in admin
      // to access login/signup pages
      if (
        pathname === "/company/login" ||
        pathname.startsWith(
          "/company/login/"
        ) ||
        pathname === "/company/signup" ||
        pathname.startsWith(
          "/company/signup/"
        )
      ) {

        router.replace(
          "/company/dashboard"
        );

        return;
      }

      setChecking(false);
      return;
    }

    // --------------------------------
    // HR
    // --------------------------------

    if (
      user.role === "HR"
    ) {

      // HR should go to HR dashboard
      // when accessing home
      if (pathname === "/") {

        router.replace(
          "/hr/dashboard"
        );

        return;
      }

      // HR cannot access company routes
      if (
        pathname === "/company" ||
        pathname.startsWith(
          "/company/"
        )
      ) {

        router.replace(
          "/hr/dashboard"
        );

        return;
      }

      // HR should not access HR login
      if (
        pathname === "/hr/login" ||
        pathname.startsWith(
          "/hr/login/"
        )
      ) {

        router.replace(
          "/hr/dashboard"
        );

        return;
      }

      setChecking(false);
      return;
    }

    // --------------------------------
    // Unknown role
    // --------------------------------

    router.replace(
      "/logout"
    );

  }, [
    hydrated,
    pathname,
    user,
    isAuthenticated,
    router,
  ]);

  // --------------------------------
  // Loading / hydration
  // --------------------------------

  if (
    !hydrated ||
    checking
  ) {

    return (
      <div
        className="
          flex
          min-h-screen
          items-center
          justify-center
        "
      >
        <div
          className="
            h-8
            w-8
            animate-spin
            rounded-full
            border-4
            border-slate-200
            border-t-blue-600
          "
        />
      </div>
    );
  }

  return (
    <>
      {children}
    </>
  );
}