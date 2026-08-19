"use client";

interface Props {
  analysis?: {
    summary?: string;
    strengths?: string[];
    issues?: string[];
  };
}

export default function AnalysisCard({
  analysis,
}: Props) {
  return (
    <div
      className="
        rounded-3xl
        bg-white
        p-6
        shadow-sm
      "
    >
      <h3
        className="
          mb-6
          text-xl
          font-semibold
        "
      >
        Verification Analysis
      </h3>

      <div className="space-y-6">

        <div>
          <h4
            className="
              mb-2
              font-medium
              text-slate-900
            "
          >
            Summary
          </h4>

          <p
            className="
              text-sm
              text-slate-600
            "
          >
            {analysis?.summary ||
              "No analysis available."}
          </p>
        </div>

        <div>
          <h4
            className="
              mb-3
              font-medium
              text-emerald-700
            "
          >
            Positive Findings
          </h4>

          <ul className="space-y-2">

            {analysis?.strengths?.length ? (
              analysis.strengths.map(
                (item, index) => (
                  <li
                    key={index}
                    className="
                      rounded-xl
                      bg-emerald-50
                      p-3
                      text-sm
                      text-emerald-700
                    "
                  >
                    {item}
                  </li>
                )
              )
            ) : (
              <li
                className="
                  text-sm
                  text-slate-500
                "
              >
                No positive findings.
              </li>
            )}

          </ul>
        </div>

        <div>
          <h4
            className="
              mb-3
              font-medium
              text-red-700
            "
          >
            Issues Found
          </h4>

          <ul className="space-y-2">

            {analysis?.issues?.length ? (
              analysis.issues.map(
                (item, index) => (
                  <li
                    key={index}
                    className="
                      rounded-xl
                      bg-red-50
                      p-3
                      text-sm
                      text-red-700
                    "
                  >
                    {item}
                  </li>
                )
              )
            ) : (
              <li
                className="
                  text-sm
                  text-slate-500
                "
              >
                No issues detected.
              </li>
            )}

          </ul>
        </div>

      </div>
    </div>
  );
}