import { create } from "zustand";

import type {
  CompanySignupFormData,
} from "@/schemas/auth.schema";

interface SignupStore {
  signupData:
    CompanySignupFormData | null;

  setSignupData: (
    data: CompanySignupFormData
  ) => void;

  clearSignupData: () => void;
}

export const useSignupStore =
  create<SignupStore>(
    (set) => ({
      signupData: null,

      setSignupData: (
        data
      ) =>
        set({
          signupData: data,
        }),

      clearSignupData: () =>
        set({
          signupData: null,
        }),
    })
  );