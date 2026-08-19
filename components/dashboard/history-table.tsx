import {
  Eye,
  Download,
} from "lucide-react";

interface Verification {
  id: string;
  student_name: string;
  course_name: string;
  platform: string;
  authenticity_score: number;
  decision: string;
  created_at: string;
}

interface Props {
  verifications: Verification[];
  isLoading: boolean;
}

function getDecisionColor(
  decision: string
) {

  switch (
    decision?.toUpperCase()
  ) {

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

function formatDecision(
  decision: string
) {

  if (
    decision === "FAKE"
  ) {
    return "Fraudulent";
  }

  if (
    decision === "SUSPICIOUS"
  ) {
    return "Suspicious";
  }

  if (
    decision === "GENUINE"
  ) {
    return "Genuine";
  }

  return decision || "-";
}

export default function HistoryTable({
  verifications,
  isLoading,
}: Props) {

  return (
    <div
      className="
        rounded-3xl
        bg-white
        p-8
        shadow-sm
      "
    >

      <div
        className="
          mb-6
          flex
          items-center
          justify-between
        "
      >

        <div>

          <h2
            className="
              text-2xl
              font-bold
            "
          >
            Recent Verifications
          </h2>

          <p
            className="
              text-slate-500
            "
          >
            Latest certificate checks
          </p>

        </div>

      </div>

      <div
        className="
          overflow-x-auto
        "
      >

        <table className="w-full">

          <thead>

            <tr
              className="
                border-b
                text-left
              "
            >

              <th className="pb-4">
                Certificate
              </th>

              <th className="pb-4">
                Candidate
              </th>

              <th className="pb-4">
                Provider
              </th>

              <th className="pb-4">
                Score
              </th>

              <th className="pb-4">
                Decision
              </th>

              <th className="pb-4">
                Date
              </th>

              <th className="pb-4">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {isLoading ? (

              [1, 2, 3, 4, 5].map(
                (item) => (

                  <tr
                    key={item}
                    className="border-b"
                  >

                    <td
                      colSpan={7}
                      className="py-5"
                    >

                      <div
                        className="
                          h-5
                          animate-pulse
                          rounded
                          bg-slate-100
                        "
                      />

                    </td>

                  </tr>

                )
              )

            ) : verifications.length > 0 ? (

              verifications.map(
                (item) => (

                  <tr
                    key={item.id}
                    className="
                      border-b
                      transition
                      hover:bg-slate-50
                    "
                  >

                    <td
                      className="
                        py-4
                        font-medium
                      "
                    >
                      {item.course_name || "-"}
                    </td>

                    <td className="py-4">
                      {item.student_name || "-"}
                    </td>

                    <td
                      className="
                        py-4
                        capitalize
                      "
                    >
                      {item.platform || "-"}
                    </td>

                    <td
                      className="
                        py-4
                        font-semibold
                      "
                    >
                      {item.authenticity_score ?? 0}%
                    </td>

                    <td className="py-4">

                      <span
                        className={`
                          rounded-full
                          px-3
                          py-1
                          text-xs
                          font-semibold
                          ${getDecisionColor(
                            item.decision
                          )}
                        `}
                      >
                        {formatDecision(
                          item.decision
                        )}
                      </span>

                    </td>

                    <td className="py-4">

                      {new Date(
                        item.created_at
                      ).toLocaleDateString()}

                    </td>

                    <td className="py-4">

                      <div
                        className="
                          flex
                          gap-3
                        "
                      >

                        <button
                          className="
                            rounded-lg
                            p-2
                            transition
                            hover:bg-slate-100
                          "
                          title="View"
                        >
                          <Eye
                            size={18}
                          />
                        </button>

                        <button
                          className="
                            rounded-lg
                            p-2
                            transition
                            hover:bg-slate-100
                          "
                          title="Download"
                        >
                          <Download
                            size={18}
                          />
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
                    py-12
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