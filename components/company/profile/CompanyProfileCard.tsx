"use client";

import { Building2, Mail, Phone, Globe } from "lucide-react";
interface CompanyProfileCardProps {
  company?: {
    name: string;
    email: string;
    phone: string;
    website: string;
    logo?: string;
    created_at?: string;
  };
  openModal:()=>void
}

export default function CompanyProfileCard({
  company,
  openModal
}: CompanyProfileCardProps) {
    console.log("company logo:",company?.logo)
  return (
    <div
      className="
        rounded-3xl
        bg-white
        p-6
        shadow-sm
      "
    >
      <div
        className="
          flex
          flex-col
          gap-6
          md:flex-row
          md:items-center
        "
      >
        <div
          className="
            flex
            h-24
            w-24
            items-center
            justify-center
            overflow-hidden
            rounded-2xl
            bg-slate-100
          "
        >
          {company?.logo ? (
            <img
              src={`${process.env.NEXT_PUBLIC_API_URL}${company.logo}`}
              alt={company.name}
              className="
                h-full
                w-full
                object-cover
              "
            />
          ) : (
            <Building2
              size={40}
              className="text-slate-500"
            />
          )}
        </div>

        <div className="flex-1">
          <h2
            className="
              text-2xl
              font-bold
              text-slate-900
            "
          >
            {company?.name || "Company Name"}
          </h2>

          <p
            className="
              mt-1
              text-sm
              text-slate-500
            "
          >
            Registered Organization
          </p>

          {company?.created_at && (
            <p
              className="
                mt-2
                text-sm
                text-slate-400
              "
            >
              Joined{" "}
              {new Date(
                company.created_at
              ).toLocaleDateString()}
            </p>
          )}
        </div>

        <button
          className="
            rounded-xl
            bg-blue-600
            px-5
            py-2.5
            text-sm
            font-medium
            text-white
            transition
            hover:bg-blue-700
          "
          onClick={openModal}
        >
          Edit Profile
        </button>
      </div>

      <div
        className="
          mt-8
          grid
          gap-4
          md:grid-cols-2
        "
      >
        <div
          className="
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-slate-200
            p-4
          "
        >
          <Mail
            size={18}
            className="text-blue-600"
          />

          <div>
            <p
              className="
                text-xs
                text-slate-500
              "
            >
              Email
            </p>

            <p
              className="
                text-sm
                font-medium
              "
            >
              {company?.email ||
                "company@example.com"}
            </p>
          </div>
        </div>

        <div
          className="
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-slate-200
            p-4
          "
        >
          <Phone
            size={18}
            className="text-green-600"
          />

          <div>
            <p
              className="
                text-xs
                text-slate-500
              "
            >
              Phone
            </p>

            <p
              className="
                text-sm
                font-medium
              "
            >
              {company?.phone ||
                "+977-9800000000"}
            </p>
          </div>
        </div>

        <div
          className="
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-slate-200
            p-4
            md:col-span-2
          "
        >
          <Globe
            size={18}
            className="text-purple-600"
          />

          <div>
            <p
              className="
                text-xs
                text-slate-500
              "
            >
              Website
            </p>

            <a
              href={company?.website}
              target="_blank"
              rel="noreferrer"
              className="
                text-sm
                font-medium
                text-blue-600
                hover:underline
              "
            >
              {company?.website ||
                "https://example.com"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}