"use client";

import { useState } from "react";

import OTPForm from "@/components/auth/otp-form";

interface VerifyHROTPModalProps {
  open: boolean;
  email: string;
  onClose: () => void;
  onVerify: (otp: string) => Promise<void>;
  onResend: () => Promise<void>;
}

export default function VerifyHROTPModal({
  open,
  email,
  onClose,
  onVerify,
  onResend,
}: VerifyHROTPModalProps) {
  const [otp, setOtp] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [resending, setResending] =
    useState(false);

  if (!open) return null;

  const handleVerify =
    async () => {
      try {
        setLoading(true);

        await onVerify(
          otp
        );
      } finally {
        setLoading(false);
      }
    };

  const handleResend =
    async () => {
      try {
        setResending(
          true
        );

        await onResend();
      } finally {
        setResending(
          false
        );
      }
    };

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/50
        p-4
      "
    >
      <div
        className="
          w-full max-w-md
          rounded-3xl
          bg-white
          p-8
          shadow-xl
        "
      >
        <div
          className="
            mb-6 text-center
          "
        >
          <h2
            className="
              text-2xl
              font-bold
              text-slate-900
            "
          >
            Verify HR Email
          </h2>

          <p
            className="
              mt-2
              text-sm
              text-slate-500
            "
          >
            Enter the 6-digit
            OTP sent to
          </p>

          <p
            className="
              mt-1
              font-medium
              text-slate-700
            "
          >
            {email}
          </p>
        </div>

        <div
          className="
            flex justify-center
          "
        >
          <OTPForm
            value={otp}
            onChange={
              setOtp
            }
          />
        </div>

        <button
          type="button"
          disabled={
            otp.length !==
              6 || loading
          }
          onClick={
            handleVerify
          }
          className="
            mt-8
            w-full
            rounded-xl
            bg-blue-600
            py-3
            font-semibold
            text-white
            transition
            hover:bg-blue-700
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          {loading
            ? "Verifying..."
            : "Verify OTP"}
        </button>

        <div
          className="
            mt-4 text-center
          "
        >
          <button
            type="button"
            disabled={
              resending
            }
            onClick={
              handleResend
            }
            className="
              text-sm
              font-medium
              text-blue-600
              hover:text-blue-700
            "
          >
            {resending
              ? "Sending..."
              : "Resend OTP"}
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="
            mt-4
            w-full
            rounded-xl
            border
            border-slate-300
            py-3
            text-slate-600
            hover:bg-slate-50
          "
        >
          Cancel
        </button>
      </div>
    </div>
  );
}