"use client";

import {
  Eye,
  Trash2,
} from "lucide-react";

interface Props {
  verifications:[];
  isLoading:boolean;
  onView:(id:string)=>void
  onDelete:(id:string)=>void
}

function getDecisionStyle(
  decision: string
) {

  switch (decision) {

    case "GENUINE":
      return `
        bg-emerald-100
        text-emerald-700
      `;

    case "SUSPICIOUS":
      return `
        bg-yellow-100
        text-yellow-700
      `;

    case "FAKE":
      return `
        bg-red-100
        text-red-700
      `;

    default:
      return `
        bg-slate-100
        text-slate-700
      `;
  }
}

export default function VerificationTable({
  verifications,
  isLoading,
  onView,
  onDelete
}: Props) {

  return (
    <div className="rounded-3xl bg-white shadow-sm">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="px-6 py-5 text-left">
                Candidate
              </th>

              <th className="px-6 py-5 text-left">
                Course
              </th>

              <th className="px-6 py-5 text-left">
                Provider
              </th>

              <th className="px-6 py-5 text-left">
                Score
              </th>

              <th className="px-6 py-5 text-left">
                Decision
              </th>

              <th className="px-6 py-5 text-left">
                Date
              </th>

              <th className="px-6 py-5 text-left">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

  {isLoading ? (

    <tr>

      <td
        colSpan={7}
        className="
          py-16
          text-center
        "
      >

        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            gap-4
          "
        >

          <div
            className="
              h-10
              w-10
              animate-spin
              rounded-full
              border-4
              border-slate-200
              border-t-blue-600
            "
          />

          <p className="text-slate-500">
            Loading verifications...
          </p>

        </div>

      </td>

    </tr>

  ) : verifications?.length > 0 ? (

    verifications.map(
      (item: any) => (

        <tr
          key={item.id}
          className="
            border-b
            hover:bg-slate-50
          "
        >

          <td className="px-6 py-5">
            {item.student_name || "-"}
          </td>

          <td className="px-6 py-5">
            {item.course_name || "-"}
          </td>

          <td className="px-6 py-5 capitalize">
            {item.platform || "-"}
          </td>

          <td className="px-6 py-5 font-semibold">
            {item.authenticity_score ?? 0}%
          </td>

          <td className="px-6 py-5">

            <span
              className={`
                rounded-full
                px-3
                py-1
                text-xs
                font-semibold
                ${getDecisionStyle(
                  item.decision
                )}
              `}
            >
              {item.decision}
            </span>

          </td>

          <td className="px-6 py-5">
            {new Date(
              item.created_at
            ).toLocaleDateString()}
          </td>

          <td className="px-6 py-5">

            <div className="flex gap-2">

              <button
                className="
                  rounded-lg
                  p-2
                  hover:bg-slate-100
                "
                onClick={()=>onView(item.id)}
              >
                <Eye size={18} />
              </button>

              <button
                className="
                  rounded-lg
                  p-2
                  text-red-500
                  hover:bg-red-50
                "
                onClick={()=>onDelete(item.id)}
              >
                <Trash2 size={18} />
              </button>

            </div>

          </td>

        </tr>
      )
    )

  ) : (

    <tr>

      <td
        colSpan={7}
        className="
          py-16
          text-center
          text-slate-500
        "
      >
        No verification records found.
      </td>

    </tr>

  )}

</tbody>

         

        </table>

      </div>

    </div>
  );
}