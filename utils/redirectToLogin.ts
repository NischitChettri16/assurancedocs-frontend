import { useAuthStore } from "@/store/auth.store";

export const redirectToLogin =
  () => {
    useAuthStore
      .getState()
      .logout();

    window.location.replace(
      "/login"
    );
  };