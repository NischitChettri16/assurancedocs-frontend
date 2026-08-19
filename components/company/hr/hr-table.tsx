"use client";

import {
  ChevronLeft,
  ChevronRight,
  Search,
  Trash2,
} from "lucide-react";

interface HR {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  is_active: boolean;
  created_at: string;
}

interface Props {
  hrs: HR[];
  search: string;
  page: number;
  pagination: {
    total_pages: number;
    total_records: number;
    has_next: boolean;
    has_previous: boolean;
  };
  onSearchChange: (
    value: string
  ) => void;
  onPageChange: (
    page: number
  ) => void;
  onHRDelete:(id:string)=>void 
}

export default function HRTable({
  hrs,
  search,
  page,
  pagination,
  onSearchChange,
  onPageChange,
  onHRDelete,
}: Props) {

  console.log("pagination from table: ",pagination);


  return (
    <div
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-sm
      "
    >

      <div
        className="
          flex
          items-center
          justify-between
          border-b
          p-6
        "
      >

        <div>

          <h3
            className="
              text-lg
              font-semibold
            "
          >
            HR Members
          </h3>

          <p
            className="
              text-sm
              text-slate-500
            "
          >
            Manage all HR users
          </p>

        </div>

        <div
          className="
            relative
            w-72
          "
        >

          <Search
            size={18}
            className="
              absolute
              left-3
              top-1/2
              -translate-y-1/2
              text-slate-400
            "
          />

          <input
            value={search}
            onChange={(e) =>
              onSearchChange(
                e.target.value
              )
            }
            placeholder="Search HR..."
            className="
              w-full
              rounded-xl
              border
              py-2
              pl-10
              pr-4
            "
          />

        </div>

      </div>

      <table className="w-full">

        <thead>

          <tr className="bg-slate-50">

            <th className="px-6 py-4 text-left">
              Name
            </th>

            <th className="px-6 py-4 text-left">
              Email
            </th>

            <th className="px-6 py-4 text-left">
              Phone
            </th>

            <th className="px-6 py-4 text-left">
              Status
            </th>

            <th className="px-6 py-4 text-right">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {hrs.length > 0 ? (

            hrs.map((hr) => (

              <tr
                key={hr.id}
                className="
                  border-t
                "
              >

                <td className="px-6 py-4">
                  {hr.first_name}{" "}
                  {hr.last_name}
                </td>

                <td className="px-6 py-4">
                  {hr.email}
                </td>

                <td className="px-6 py-4">
                  {hr.phone}
                </td>

                <td className="px-6 py-4">

                  <span
                    className={
                      hr.is_active
                        ? `
                        rounded-full
                        bg-green-100
                        px-3 py-1
                        text-xs
                        text-green-700
                      `
                        : `
                        rounded-full
                        bg-red-100
                        px-3 py-1
                        text-xs
                        text-red-700
                      `
                    }
                  >
                    {hr.is_active
                      ? "Active"
                      : "Inactive"}
                  </span>

                </td>

                <td className="px-6 py-4 text-right">

                  <button
                    className="
                      rounded-lg
                      p-2
                      text-red-500
                    "
                    onClick={()=>onHRDelete(hr?.id)}
                  >
                    <Trash2
                      size={18}
                    />
                  </button>

                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td
                colSpan={5}
                className="
                  py-12
                  text-center
                  text-slate-500
                "
              >
                No HR found.
              </td>

            </tr>

          )}

        </tbody>

      </table>

      <div
        className="
          flex
          items-center
          justify-between
          border-t
          p-5
        "
      >

        <span
          className="
            text-sm
            text-slate-500
          "
        >
          Total Records:
          {" "}
          {
            pagination?.total_records
          }
        </span>

        <div
          className="
            flex
            items-center
            gap-2
          "
        >

          <button
            disabled={
              !pagination?.has_previous
            }
            onClick={() =>
              onPageChange(
                page - 1
              )
            }
            className="
              rounded-lg
              border
              p-2
            "
          >
            <ChevronLeft
              size={18}
            />
          </button>

          <span>
            {page}
            {" / "}
            {
              pagination?.total_pages
            }
          </span>

          <button
            disabled={
              !pagination?.has_next
            }
            onClick={() =>
              onPageChange(
                page + 1
              )
            }
            className="
              rounded-lg
              border
              p-2
            "
          >
            <ChevronRight
              size={18}
            />
          </button>

        </div>

      </div>

    </div>
  );
}