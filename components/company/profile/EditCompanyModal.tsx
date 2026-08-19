"use client";

import { useEffect, useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  company: any;
  onSubmit: (
    data: any
  ) => Promise<void>;
}

export default function EditCompanyModal({
  open,
  onClose,
  company,
  onSubmit,
}: Props) {

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      phone: "",
      website: "",
      logo: null as File | null,
    });
    const logoUrl=process.env.NEXT_PUBLIC_API_URL+company?.logo

  const [
    preview,
    setPreview,
  ] = useState(logoUrl);

  useEffect(() => {

    if (company) {

      setFormData({
        name:
          company.name || "",
        email:
          company.email || "",
        phone:
          company.phone || "",
        website:
          company.website || "",
        logo: null,
      });

      setPreview(
        logoUrl|| ""
      );
    }

  }, [company]);

  if (!open) return null;

  const handleLogoChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const file =
      e.target.files?.[0];
      console.log("file: ",file);

    if (!file) return;

    setFormData({
      ...formData,
      logo: file,
    });

    setPreview(
      URL.createObjectURL(
        file
      )
    );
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
          max-w-xl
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
          Edit Company
        </h2>

        {/* Logo Preview */}

        <div
          className="
            mb-6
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
              bg-slate-100
            "
          >

            {preview ? (

              <img
                src={preview}
                alt="Company Logo"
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
                  items-center
                  justify-center
                  text-sm
                  text-slate-500
                "
              >
                No Logo
              </div>

            )}

          </div>

          <label
            className="
              cursor-pointer
              rounded-xl
              border
              px-4
              py-2
              text-sm
              hover:bg-slate-50
            "
          >
            Change Logo

            <input
              type="file"
              accept="image/*"
              onChange={
                handleLogoChange
              }
              className="hidden"
            />

          </label>

        </div>

        <div className="space-y-4">

          <input
            value={
              formData.name
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                name:
                  e.target.value,
              })
            }
            placeholder="Company Name"
            className="
              w-full
              rounded-xl
              border
              px-4
              py-3
            "
          />

          <input
            value={
              formData.email
            }
            disabled
            placeholder="Email"
            className="
              w-full
              cursor-not-allowed
              rounded-xl
              border
              bg-slate-100
              px-4
              py-3
            "
          />

          <input
            value={
              formData.phone
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                phone:
                  e.target.value,
              })
            }
            placeholder="Phone"
            className="
              w-full
              rounded-xl
              border
              px-4
              py-3
            "
          />

          <input
            value={
              formData.website
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                website:
                  e.target.value,
              })
            }
            placeholder="Website"
            className="
              w-full
              rounded-xl
              border
              px-4
              py-3
            "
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
            onClick={() =>
              onSubmit(
                formData
              )
            }
            className="
              rounded-xl
              bg-blue-600
              px-5
              py-2
              text-white
            "
          >
            Save Changes
          </button>

        </div>

      </div>
    </div>
  );
}