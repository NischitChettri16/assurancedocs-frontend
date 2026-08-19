"use client";

import api from "@/lib/api";
import { getErrorMessage } from "@/utils/error-parser";
import { Dispatch, SetStateAction, useState } from "react";
import { toast } from "react-toastify";
interface HRData {
  first_name: string;
  last_name: string;
  email: string;
}


interface Props {
  open: boolean;
  onClose: () => void;
  closeAfterOTPSent:()=>void;
  isLoading:boolean;
  setLoading:Dispatch<SetStateAction<boolean>>;
  setHrData:Dispatch<SetStateAction<HRData>>;
}

export default function AddHRModal({
  open,
  onClose,
  closeAfterOTPSent,
  isLoading,
  setLoading,
  setHrData,

}: Props) {
  const [firstName, setFirstName] =
    useState("");

  const [lastName, setLastName] =
    useState("");

  const [email, setEmail] =
    useState("");

  if (!open) return null;

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    console.log({
      firstName,
      lastName,
      email,
    });
    

   setLoading(true);

    try {
        const response =
          await api.post(
            "/api/otp/send-otp/",
            {
              email,
              firstName,
              lastName
            }
          );

          setLoading(true);
    
        const result =
          response.data;
    
        if (result.success) {
          toast.success(
            result.message
          );
          setHrData({
            email:email,
            first_name:firstName,
            last_name:lastName
          });
    
        }

      } catch (error) {
        toast.error(
          getErrorMessage(error)
        );
      }finally{
        setLoading(false);
      }
     closeAfterOTPSent();
  };

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-black/50
      "
    >
      <div
        className="
          w-full max-w-lg
          rounded-2xl
          bg-white
          p-6
        "
      >
        <h2
          className="
            mb-6
            text-2xl
            font-bold
          "
        >
          Add HR
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <input
            value={firstName}
            onChange={(e) =>
              setFirstName(
                e.target.value
              )
            }
            placeholder="First Name"
            className="
              w-full
              rounded-xl
              border
              p-3
            "
          />

          <input
            value={lastName}
            onChange={(e) =>
              setLastName(
                e.target.value
              )
            }
            placeholder="Last Name"
            className="
              w-full
              rounded-xl
              border
              p-3
            "
          />

          <input
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            placeholder="Email"
            className="
              w-full
              rounded-xl
              border
              p-3
            "
          />

          <div
            className="
              flex justify-end gap-3
            "
          >
            <button
              type="button"
              onClick={onClose}
              className="
                rounded-xl
                border
                px-4 py-2
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              className="
                rounded-xl
                bg-blue-600
                px-4 py-2
                text-white
              "
            >
              {isLoading ? "sending..." : "Send OTP"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}