
"use client";
import { useState } from "react";
import AuthLayout from "@/components/auth/auth-layout";
import OTPForm from "@/components/auth/otp-form";
import publicApi from "@/lib/public-api";
import { useSignupStore } from "@/store/signup.store";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/utils/error-parser";


export default function SignupPage() {
  const router=useRouter();

const resendOTP = async () => {
  try {
    const signupData =
      useSignupStore
        .getState()
        .signupData;

    if (!signupData) {
      throw new Error(
        "Signup data not found."
      );
    }

    await publicApi.post(
      "/api/otp/send-otp/",
      {
        email:
          signupData.email,
      }
    );

    toast.success(
      "OTP sent successfully"
    );
  } catch (error: unknown) {
     toast.error(getErrorMessage(error));
  }
};



  const [otp, setOtp] =
    useState("");

  const handleSignup =
  async () => {
    try {
      const signupData =
        useSignupStore
          .getState()
          .signupData;

      if (!signupData) {
        throw new Error(
          "Signup session expired. Please signup again."
        );
      }

      const response =
        await publicApi.post(
          "/api/company/signup/",
          {
            ...signupData,
            otp,
          }
        );

      const result =
        response.data;

      toast.success(
        "Account created successfully"
      );

      useSignupStore
        .getState()
        .clearSignupData();

      router.push(
        "/company/dashboard"
      );
      
      return result;
    } catch (error: unknown) {
      toast.error(getErrorMessage(error));

      throw error;
    }
  };



  return (
    <AuthLayout
      title="Verify Your Email"
      subtitle="We've sent a 6-digit verification code to your email address."
    >
      <div className="space-y-6">
        <OTPForm
          value={otp}
          onChange={setOtp}
        />

        <button
        onClick={handleSignup}
          className="
            w-full
            rounded-xl
            bg-blue-600
            py-3
            font-semibold
            text-white
            transition
            hover:bg-blue-700
          "
        >
          Verify OTP
        </button>

        <p className="text-center text-sm text-slate-500">
          Didn't receive the code?{" "}
          <button
            type="button"
            className="
              font-medium
              text-blue-600
              hover:text-blue-700
            "
            onClick={resendOTP}
          >
            Resend OTP
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}