// src/store/auth.store.ts

import { create } from "zustand";
import { persist } from "zustand/middleware";

import type { User } from "@/schemas/user.schema";

interface AuthState {
  user: User | null;

  isAuthenticated: boolean;

  login: (payload: {
    user: User;
  }) => void;

  logout: () => void;
}

export const useAuthStore =
  create<AuthState>()(
    persist(
      (set) => ({

        user: null,

        isAuthenticated: false,

        // -----------------------------
        // Login
        // -----------------------------

        login: (payload) =>
          set({
            user:
              payload.user,

            isAuthenticated:
              true,
          }),

        // -----------------------------
        // Logout
        // -----------------------------

        logout: () =>
          set({
            user: null,

            isAuthenticated:
              false,
          }),

      }),

      {
        name: "auth-storage",
      }
    )
  );