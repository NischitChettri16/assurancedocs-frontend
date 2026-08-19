"use client";

import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CompanySignupSchema,
} from "@/schemas/auth.schema";

import type {
  CompanySignupFormData
} from "@/types/auth.types";
import { useSignupStore } from "@/store/signup.store";
import publicApi from "@/lib/public-api";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { getErrorMessage } from "@/utils/error-parser";

export default function SignupForm() {
  const [showPassword, setShowPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CompanySignupFormData>({
    resolver: zodResolver(
      CompanySignupSchema
    ),
  });
  console.log("clicked..")
  console.log("Errors:",errors)
  const router=useRouter();
  const onSubmit = async (
    data: CompanySignupFormData
  ) => {
    console.log(data);
    try{
     const response= await publicApi.post('/api/otp/send-otp/',JSON.stringify(data));
     const result= response.data;
     console.log("result: ",result);
     if(result.success){
      toast.success(result.message);
      useSignupStore.getState().setSignupData(data);
      router.push("/company/otp");
      return;
     } 
    }catch(error){
      toast.error(getErrorMessage(error))
    }
  };

  return (
    <form
      onSubmit={handleSubmit(
        onSubmit
      )}
      className="space-y-5"
    >
      <div>
        <label className="mb-2 block font-medium">
          Company Name
        </label>

        <input
          {...register(
            "company_name"
          )}
          className="w-full rounded-xl border p-3"
        />

        {errors.company_name && (
          <p className="mt-1 text-sm text-red-500">
            {
              errors.company_name
                .message
            }
          </p>
        )}
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Company Email
        </label>

        <input
          {...register(
            "company_email"
          )}
          type="email"
          className="w-full rounded-xl border p-3"
        />

        {errors.company_email && (
          <p className="mt-1 text-sm text-red-500">
            {
              errors.company_email
                .message
            }
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-2 block font-medium">
            First Name
          </label>

          <input
            {...register(
              "first_name"
            )}
            className="w-full rounded-xl border p-3"
          />

          {errors.first_name && (
            <p className="mt-1 text-sm text-red-500">
              {
                errors.first_name
                  .message
              }
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Last Name
          </label>

          <input
            {...register(
              "last_name"
            )}
            className="w-full rounded-xl border p-3"
          />

          {errors.last_name && (
            <p className="mt-1 text-sm text-red-500">
              {
                errors.last_name
                  .message
              }
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Admin Email
        </label>

        <input
          {...register(
            "email"
          )}
          type="email"
          className="w-full rounded-xl border p-3"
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
            {...register(
              "password"
            )}
            type={
              showPassword
                ? "text"
                : "password"
            }
            className="w-full rounded-xl border p-3 pr-12"
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
            className="absolute right-4 top-4"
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
            {
              errors.password
                .message
            }
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={
          isSubmitting
        }
        className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isSubmitting
          ? "Creating..."
          : "Create Account"}
      </button>

      <p className="text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link
          href="/company/login"
          className="font-medium text-blue-600"
        >
          Login
        </Link>
      </p>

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