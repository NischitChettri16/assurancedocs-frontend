"use client";

import {
  useEffect,
  useState,
} from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  profile: any;
  onSubmit: (
    data: any
  ) => Promise<void>;
}

export default function EditHRProfileModal({
  open,
  onClose,
  profile,
  onSubmit,
}: Props) {

  const [formData, setFormData] =
    useState({
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
      profile_image:
        null as File | null,
    });
  const previewImage=process.env.NEXT_PUBLIC_API_URL+profile.profile_image
  const [preview, setPreview] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {

    if (!profile) {
      return;
    }

    setFormData({
      first_name:
        profile.first_name || "",

      last_name:
        profile.last_name || "",

      email:
        profile.email || "",

      phone:
        profile.phone || "",

      profile_image: null,
    });

    setPreview(
      previewImage || ""
    );

  }, [profile]);

  useEffect(() => {

    return () => {
      if (
        preview &&
        preview.startsWith("blob:")
      ) {
        URL.revokeObjectURL(
          preview
        );
      }
    };

  }, [preview]);

  if (!open) {
    return null;
  }

  const handlePictureChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file =
      e.target.files?.[0];

    if (!file) {
      return;
    }

    setFormData(
      (previous) => ({
        ...previous,
        profile_picture: file,
      })
    );

    const objectUrl =
      URL.createObjectURL(
        file
      );

    setPreview(
      objectUrl
    );
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    try {

      setLoading(true);

      await onSubmit(
        formData
      );

      onClose();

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
          max-w-xl
          rounded-3xl
          bg-white
          p-6
          shadow-xl
        "
      >

        <div className="mb-6">

          <h2
            className="
              text-xl
              font-semibold
              text-slate-900
            "
          >
            Edit Profile
          </h2>

          <p
            className="
              mt-1
              text-sm
              text-slate-500
            "
          >
            Update your profile information.
          </p>

        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Profile Picture */}

          <div
            className="
              flex
              flex-col
              items-center
              gap-4
            "
          >

            <div
              className="
                h-28
                w-28
                overflow-hidden
                rounded-full
                border
                border-slate-200
                bg-blue-50
              "
            >

              {preview ? (

                <img
                  src={preview}
                  alt="Profile preview"
                  className="
                    h-full
                    w-full
                    object-cover
                  "
                />

              ) : (

                <div
                  className="
                    flex
                    h-full
                    w-full
                    items-center
                    justify-center
                    text-sm
                    text-slate-400
                  "
                >
                  No Photo
                </div>

              )}

            </div>

            <label
              className="
                cursor-pointer
                rounded-xl
                border
                border-slate-200
                px-4
                py-2
                text-sm
                font-medium
                text-slate-700
                transition
                hover:bg-slate-50
              "
            >
              Choose Profile Picture

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={
                  handlePictureChange
                }
                className="hidden"
              />
            </label>

          </div>

          {/* First Name */}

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
              First Name
            </label>

            <input
              value={
                formData.first_name
              }
              onChange={(e) =>
                setFormData(
                  (previous) => ({
                    ...previous,
                    first_name:
                      e.target.value,
                  })
                )
              }
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                px-4
                py-3
                outline-none
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-500/20
              "
            />

          </div>

          {/* Last Name */}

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
              Last Name
            </label>

            <input
              value={
                formData.last_name
              }
              onChange={(e) =>
                setFormData(
                  (previous) => ({
                    ...previous,
                    last_name:
                      e.target.value,
                  })
                )
              }
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                px-4
                py-3
                outline-none
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-500/20
              "
            />

          </div>

          {/* Email - Read Only */}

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
              Email
            </label>

            <input
              value={
                formData.email
              }
              disabled
              className="
                w-full
                cursor-not-allowed
                rounded-xl
                border
                border-slate-200
                bg-slate-100
                px-4
                py-3
                text-slate-500
              "
            />

            <p
              className="
                mt-1
                text-xs
                text-slate-400
              "
            >
              Email address cannot be changed.
            </p>

          </div>

          {/* Phone */}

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
              Phone
            </label>

            <input
              value={
                formData.phone
              }
              onChange={(e) =>
                setFormData(
                  (previous) => ({
                    ...previous,
                    phone:
                      e.target.value,
                  })
                )
              }
              className="
                w-full
                rounded-xl
                border
                border-slate-200
                px-4
                py-3
                outline-none
                focus:border-blue-500
                focus:ring-2
                focus:ring-blue-500/20
              "
            />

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
                hover:bg-slate-50
              "
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="
                rounded-xl
                bg-blue-600
                px-5
                py-2.5
                text-sm
                font-semibold
                text-white
                hover:bg-blue-700
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >
              {loading
                ? "Saving..."
                : "Save Changes"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}