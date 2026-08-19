"use client";

import { useState } from "react";
import {
  Eye,
  EyeOff,
} from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (
    data: {
      old_password: string;
      new_password: string;
      confirm_password: string;
    }
  ) => Promise<void>;
}


  const PasswordInput = ({
    value,
    placeholder,
    visible,
    toggle,
    onChange,
  }: any) => (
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
          px-4
          py-3
          pr-12
          outline-none
          focus:border-blue-500
        "
      />

      <button
        type="button"
        onClick={toggle}
        className="
          absolute
          right-3
          top-1/2
          -translate-y-1/2
          text-slate-500
        "
      >
        {visible ? (
          <EyeOff
            size={18}
          />
        ) : (
          <Eye
            size={18}
          />
        )}
      </button>

    </div>
  );

export default function ChangePasswordModal({
  open,
  onClose,
  onSubmit,
}: Props) {

  const [
    isLoading,
    setIsLoading,
  ] = useState(false);

  const [
    showOld,
    setShowOld,
  ] = useState(false);

  const [
    showNew,
    setShowNew,
  ] = useState(false);

  const [
    showConfirm,
    setShowConfirm,
  ] = useState(false);

  const [
    formData,
    setFormData,
  ] = useState({
    old_password: "",
    new_password: "",
    confirm_password: "",
  });

  if (!open) return null;

  const handleSubmit =
    async () => {

      if (
        formData.new_password !==
        formData.confirm_password
      ) {

        alert(
          "Passwords do not match."
        );

        return;
      }

      try {

        setIsLoading(
          true
        );

        await onSubmit(
          formData
        );

        setFormData({
          old_password: "",
          new_password: "",
          confirm_password: "",
        });

      } finally {

        setIsLoading(
          false
        );
      }
    };



  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/40
      "
    >
      <div
        className="
          w-full
          max-w-lg
          rounded-3xl
          bg-white
          p-6
        "
      >

        <h2
          className="
            mb-6
            text-xl
            font-semibold
          "
        >
          Change Password
        </h2>

        <div className="space-y-4">

          <PasswordInput
            value={
              formData.old_password
            }
            placeholder="Current Password"
            visible={showOld}
            toggle={() =>
              setShowOld(
                !showOld
              )
            }
            onChange={(e: any) =>
              setFormData({
                ...formData,
                old_password:
                  e.target.value,
              })
            }
          />

          <PasswordInput
            value={
              formData.new_password
            }
            placeholder="New Password"
            visible={showNew}
            toggle={() =>
              setShowNew(
                !showNew
              )
            }
            onChange={(e: any) =>
              setFormData({
                ...formData,
                new_password:
                  e.target.value,
              })
            }
          />

          <PasswordInput
            value={
              formData.confirm_password
            }
            placeholder="Confirm Password"
            visible={
              showConfirm
            }
            toggle={() =>
              setShowConfirm(
                !showConfirm
              )
            }
            onChange={(e: any) =>
              setFormData({
                ...formData,
                confirm_password:
                  e.target.value,
              })
            }
          />

        </div>

        <div
          className="
            mt-6
            flex
            justify-end
            gap-3
          "
        >

          <button
            onClick={onClose}
            disabled={isLoading}
            className="
              rounded-xl
              border
              px-5
              py-2
            "
          >
            Cancel
          </button>

          <button
            onClick={
              handleSubmit
            }
            disabled={isLoading}
            className="
              rounded-xl
              bg-blue-600
              px-5
              py-2
              text-white
              disabled:opacity-50
            "
          >
            {isLoading
              ? "Updating..."
              : "Change Password"}
          </button>

        </div>

      </div>
    </div>
  );
}