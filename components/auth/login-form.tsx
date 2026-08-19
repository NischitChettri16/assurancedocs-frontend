"use client";

import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  LoginSchema,
  type LoginFormData,
} from "@/schemas/auth.schema";

import publicApi from "@/lib/public-api";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/utils/error-parser";
import { useAuthStore } from "@/store/auth.store";

export default function LoginForm() {

  const [showPassword, setShowPassword] =
    useState(false);
    const{login}=useAuthStore();

  const router = useRouter();

  const pathname = usePathname();

  const showSignup =
    pathname === "/company/login";

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<LoginFormData>({
    resolver: zodResolver(
      LoginSchema
    ),
  });

const onSubmit = async (
  data: LoginFormData
) => {
  try {

    const response =
      await publicApi.post(
        "/api/company/login/",
        data
      );

    const result =
      response.data;

    console.log(
      "login result:",
      result
    );

    if (!result.success) {
      return;
    }

    // Store authentication data
    login({
      user: result.user,
    });

    toast.success(
      result.message
    );

    // --------------------------------
    // Redirect based on user role
    // --------------------------------

    if (
      result.user.role === "HR"
    ) {

      router.push(
        "/hr/dashboard"
      );

      return;
    }

    if (
      result.user.role ===
      "COMPANY_ADMIN"
    ) {

      router.push(
        "/company/dashboard"
      );

      return;
    }

    toast.error(
      "Unable to determine your account role."
    );

  } catch (error) {

    console.error(
      "Login error:",
      error
    );

    toast.error(
      getErrorMessage(error)
    );
  }
};
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >

      <div>
        <label className="mb-2 block font-medium">
          Email
        </label>

        <input
          {...register("email")}
          type="email"
          placeholder="john@example.com"
          className="
            w-full
            rounded-xl
            border
            p-3
            outline-none
            focus:ring-2
            focus:ring-blue-500
          "
        />

        {errors.email && (
          <p className="mt-1 text-sm text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Password
        </label>

        <div className="relative">

          <input
            {...register("password")}
            type={
              showPassword
                ? "text"
                : "password"
            }
            placeholder="••••••••"
            className="
              w-full
              rounded-xl
              border
              p-3
              pr-12
              outline-none
              focus:ring-2
              focus:ring-blue-500
            "
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
            className="
              absolute
              right-4
              top-4
            "
          >
            {showPassword ? (
              <EyeOff size={20} />
            ) : (
              <Eye size={20} />
            )}
          </button>

        </div>

        {errors.password && (
          <p className="mt-1 text-sm text-red-500">
            {errors.password.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="
          w-full
          rounded-xl
          bg-blue-600
          py-3
          font-semibold
          text-white
          transition
          hover:bg-blue-700
          disabled:opacity-50
        "
      >
        {isSubmitting
          ? "Logging in..."
          : "Login"}
      </button>

      {showSignup && (
        <p className="text-center text-sm text-slate-500">
          Don't have a company account?{" "}

          <Link
            href="/company/signup"
            className="
              font-medium
              text-blue-600
              hover:underline
            "
          >
            Register Company
          </Link>
        </p>
      )}

       <div className="text-center">
      <Link
        href="/"
        className="
          text-sm
          font-medium
          text-slate-500
          transition
          hover:text-blue-600
          hover:underline
        "
      >
        ← Back to Home
      </Link>
    </div>


    </form>
  );
}