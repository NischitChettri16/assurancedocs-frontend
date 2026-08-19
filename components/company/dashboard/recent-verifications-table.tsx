"use client";

interface Verification {
  id: string;
  student_name: string | null;
  course_name: string | null;
  platform: string | null;
  decision: string;
  score: number;
  status: string;
  created_at: string;
}

interface Props {
  data: Verification[];
}

export default function RecentVerificationsTable({
  data,
}: Props) {

  const getStatusColor = (
    decision: string
  ) => {

    if (decision === "GENUINE") {
      return `
        bg-green-100
        text-green-700
      `;
    }

    if (
      decision === "SUSPICIOUS"
    ) {
      return `
        bg-yellow-100
        text-yellow-700
      `;
    }

    return `
      bg-red-100
      text-red-700
    `;
  };

  return (
    <div
      className="
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-6
      "
    >
      <h3
        className="
          mb-6
          text-lg
          font-semibold
        "
      >
        Recent Verifications
      </h3>

      <div
        className="
          overflow-x-auto
        "
      >
        <table
          className="
            w-full
          "
        >
          <thead>
            <tr
              className="
                border-b
              "
            >
              <th className="py-3 text-left">
                Candidate
              </th>

              <th className="py-3 text-left">
                Course
              </th>

              <th className="py-3 text-left">
                Platform
              </th>

              <th className="py-3 text-left">
                Score
              </th>

              <th className="py-3 text-left">
                Date
              </th>

              <th className="py-3 text-left">
                Status
              </th>
            </tr>
          </thead>

          <tbody>

            {data.length === 0 ? (

              <tr>
                <td
                  colSpan={6}
                  className="
                    py-6
                    text-center
                    text-slate-500
                  "
                >
                  No verifications found.
                </td>
              </tr>

            ) : (

              data.map(
                (
                  verification
                ) => (

                  <tr
                    key={
                      verification.id
                    }
                    className="
                      border-b
                    "
                  >
                    <td className="py-4">
                      {
                        verification.student_name ||
                        "-"
                      }
                    </td>

                    <td className="py-4">
                      {
                        verification.course_name ||
                        "-"
                      }
                    </td>

                    <td className="py-4 capitalize">
                      {
                        verification.platform ||
                        "-"
                      }
                    </td>

                    <td className="py-4">
                      {
                        verification.score
                      }
                      %
                    </td>

                    <td className="py-4">
                      {
                        new Date(
                          verification.created_at
                        ).toLocaleDateString()
                      }
                    </td>

                    <td className="py-4">
                      <span
                        className={`
                          rounded-full
                          px-3
                          py-1
                          text-sm
                          ${getStatusColor(
                            verification.decision
                          )}
                        `}
                      >
                        {
                          verification.decision
                        }
                      </span>
                    </td>
                  </tr>

                )
              )

            )}

          </tbody>
        </table>
      </div>
    </div>
  );
}