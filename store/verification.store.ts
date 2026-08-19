import { create } from "zustand";

interface VerificationStore {
  verificationId: string | null;

  status: string | null;
  progress: number;

  isUploading: boolean;

  result: any;

  error: string | null;

  setVerificationId: (
    id: string
  ) => void;

  setStatus: (
    status: string
  ) => void;

  setProgress: (
    progress: number
  ) => void;

  setUploading: (
    uploading: boolean
  ) => void;

  setResult: (
    result: any
  ) => void;

  setError: (
    error: string | null
  ) => void;

  reset: () => void;
}

export const useVerificationStore =
  create<VerificationStore>(
    (set) => ({
      verificationId: null,

      status: null,

      progress: 0,

      isUploading: false,

      result: null,

      error: null,

      setVerificationId: (
        verificationId
      ) =>
        set({
          verificationId,
        }),

      setStatus: (
        status
      ) =>
        set({
          status,
        }),

      setProgress: (
        progress
      ) =>
        set({
          progress,
        }),

      setUploading: (
        isUploading
      ) =>
        set({
          isUploading,
        }),

      setResult: (
        result
      ) =>
        set({
          result,
        }),

      setError: (
        error
      ) =>
        set({
          error,
        }),

      reset: () =>
        set({
          verificationId: null,
          status: null,
          progress: 0,
          isUploading: false,
          result: null,
          error: null,
        }),
    })
  );