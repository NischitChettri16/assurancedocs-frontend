"use client";

import { useState } from "react";
import {
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;

  onSubmit: (data: {
    current_password: string;
    new_password: string;
    confirm_password: string;
  }) => Promise<void>;
}

interface PasswordInputProps {
  value: string;
  placeholder: string;
  visible: boolean;
  onToggle: () => void;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement>
  ) => void;
}

function PasswordInput({
  value,
  placeholder,
  visible,
  onToggle,
  onChange,
}: PasswordInputProps) {
  return (
    <div className="relative">
      <input
        type={
          visible
            ? "text"
            : "password"
        }
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="
          w-full
          rounded-xl
          border
          border-slate-200
          px-4
          py-3
          pr-12
          outline-none
          focus:border-blue-500
          focus:ring-2
          focus:ring-blue-500/20
        "
      />

      <button
        type="button"
        onClick={onToggle}
        className="
          absolute
          right-4
          top-1/2
          -translate-y-1/2
          text-slate-500
          hover:text-slate-700
        "
      >
        {visible ? (
          <EyeOff size={19} />
        ) : (
          <Eye size={19} />
        )}
      </button>
    </div>
  );
}

export default function HRChangePasswordModal({
  open,
  onClose,
  onSubmit,
}: Props) {
  const [formData, setFormData] =
    useState({
      current_password: "",
      new_password: "",
      confirm_password: "",
    });

  const [showCurrent, setShowCurrent] =
    useState(false);

  const [showNew, setShowNew] =
    useState(false);

  const [showConfirm, setShowConfirm] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  if (!open) {
    return null;
  }

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (
      !formData.current_password ||
      !formData.new_password ||
      !formData.confirm_password
    ) {
      return;
    }

    if (
      formData.new_password !==
      formData.confirm_password
    ) {
      return;
    }

    try {
      setLoading(true);

      await onSubmit(
        formData
      );

      setFormData({
        current_password: "",
        new_password: "",
        confirm_password: "",
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/40
        px-4
      "
    >
      <div
        className="
          w-full
          max-w-lg
          rounded-3xl
          bg-white
          p-6
          shadow-xl
        "
      >
        <div className="mb-6">
          <div
            className="
              mb-4
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-xl
              bg-blue-100
            "
          >
            <LockKeyhole
              size={24}
              className="text-blue-600"
            />
          </div>

          <h2
            className="
              text-xl
              font-semibold
              text-slate-900
            "
          >
            Change Password
          </h2>

          <p
            className="
              mt-1
              text-sm
              text-slate-500
            "
          >
            Update your account password.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Current Password */}
          <div>
            <label
              className="
                mb-2
                block
                text-sm
                font-medium
                text-slate-700
              "
            >
              Current Password
            </label>

            <PasswordInput
              value={
                formData.current_password
              }
              placeholder="Enter current password"
              visible={showCurrent}
              onToggle={() =>
                setShowCurrent(
                  !showCurrent
                )
              }
              onChange={(e) =>
                setFormData(
                  (prev) => ({
                    ...prev,
                    current_password:
                      e.target.value,
                  })
                )
              }
            />
          </div>

          {/* New Password */}
          <div>
            <label
              className="
                mb-2
                block
                text-sm
                font-medium
                text-slate-700
              "
            >
              New Password
            </label>

            <PasswordInput
              value={
                formData.new_password
              }
              placeholder="Enter new password"
              visible={showNew}
              onToggle={() =>
                setShowNew(
                  !showNew
                )
              }
              onChange={(e) =>
                setFormData(
                  (prev) => ({
                    ...prev,
                    new_password:
                      e.target.value,
                  })
                )
              }
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label
              className="
                mb-2
                block
                text-sm
                font-medium
                text-slate-700
              "
            >
              Confirm Password
            </label>

            <PasswordInput
              value={
                formData.confirm_password
              }
              placeholder="Confirm new password"
              visible={showConfirm}
              onToggle={() =>
                setShowConfirm(
                  !showConfirm
                )
              }
              onChange={(e) =>
                setFormData(
                  (prev) => ({
                    ...prev,
                    confirm_password:
                      e.target.value,
                  })
                )
              }
            />

            {formData.confirm_password &&
              formData.new_password !==
                formData.confirm_password && (
                <p
                  className="
                    mt-1
                    text-sm
                    text-red-500
                  "
                >
                  Passwords do not match.
                </p>
              )}
          </div>

          {/* Buttons */}
          <div
            className="
              flex
              justify-end
              gap-3
              pt-2
            "
          >
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="
                rounded-xl
                border
                border-slate-200
                px-5
                py-2.5
                text-sm
                font-medium
                text-slate-700
                transition
                hover:bg-slate-50
                disabled:opacity-50
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                loading ||
                formData.new_password !==
                  formData.confirm_password
              }
              className="
                rounded-xl
                bg-blue-600
                px-5
                py-2.5
                text-sm
                font-semibold
                text-white
                transition
                hover:bg-blue-700
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {loading
                ? "Updating..."
                : "Change Password"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}