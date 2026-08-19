interface Props {
  verification: any;
}

export default function VisualFeaturesCard({
  verification,
}: Props) {

  const visual =
    verification?.raw_result
      ?.visual_features;

  const logos =
    visual?.logos || [];

  const signatures =
    visual?.signatures || [];

  const stamps =
    visual?.stamps || [];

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
          text-lg
          font-semibold
        "
      >
        Visual Features Detection
      </h3>

      <div
        className="
          grid
          gap-4
          md:grid-cols-3
        "
      >

        {/* Logos */}

        <div
          className="
            rounded-2xl
            border
            border-slate-200
            p-4
          "
        >

          <h4
            className="
              text-sm
              font-medium
              text-slate-500
            "
          >
            Logos Detected
          </h4>

          <p
            className="
              mt-2
              text-3xl
              font-bold
              text-blue-600
            "
          >
            {logos.length}
          </p>

          {logos.length > 0 && (

            <div
              className="
                mt-3
                text-xs
                text-slate-500
              "
            >
              Highest confidence:
              {" "}
              {Math.max(
                ...logos.map(
                  (item: any) =>
                    Math.round(
                      item.confidence *
                        100
                    )
                )
              )}
              %
            </div>

          )}

        </div>

        {/* Signatures */}

        <div
          className="
            rounded-2xl
            border
            border-slate-200
            p-4
          "
        >

          <h4
            className="
              text-sm
              font-medium
              text-slate-500
            "
          >
            Signatures Detected
          </h4>

          <p
            className="
              mt-2
              text-3xl
              font-bold
              text-emerald-600
            "
          >
            {signatures.length}
          </p>

          {signatures.length > 0 && (

            <div
              className="
                mt-3
                text-xs
                text-slate-500
              "
            >
              Highest confidence:
              {" "}
              {Math.max(
                ...signatures.map(
                  (item: any) =>
                    Math.round(
                      item.confidence *
                        100
                    )
                )
              )}
              %
            </div>

          )}

        </div>

        {/* Stamps */}

        <div
          className="
            rounded-2xl
            border
            border-slate-200
            p-4
          "
        >

          <h4
            className="
              text-sm
              font-medium
              text-slate-500
            "
          >
            Stamps Detected
          </h4>

          <p
            className="
              mt-2
              text-3xl
              font-bold
              text-purple-600
            "
          >
            {stamps.length}
          </p>

          {stamps.length > 0 && (

            <div
              className="
                mt-3
                text-xs
                text-slate-500
              "
            >
              Highest confidence:
              {" "}
              {Math.max(
                ...stamps.map(
                  (item: any) =>
                    Math.round(
                      item.confidence *
                        100
                    )
                )
              )}
              %
            </div>

          )}

        </div>

      </div>

      {/* Detailed Detection Data */}

      <div className="mt-8">

        <h4
          className="
            mb-4
            font-medium
          "
        >
          Detection Details
        </h4>

        <div
          className="
            overflow-x-auto
          "
        >

          <table
            className="
              w-full
              text-sm
            "
          >

            <thead>

              <tr
                className="
                  border-b
                "
              >

                <th className="py-3 text-left">
                  Type
                </th>

                <th className="py-3 text-left">
                  Confidence
                </th>

                <th className="py-3 text-left">
                  Bounding Box
                </th>

              </tr>

            </thead>

            <tbody>

              {[
                ...logos.map(
                  (item: any) => ({
                    ...item,
                    type: "Logo",
                  })
                ),

                ...signatures.map(
                  (item: any) => ({
                    ...item,
                    type:
                      "Signature",
                  })
                ),

                ...stamps.map(
                  (item: any) => ({
                    ...item,
                    type: "Stamp",
                  })
                ),
              ].map(
                (
                  detection: any,
                  index
                ) => (

                  <tr
                    key={index}
                    className="
                      border-b
                    "
                  >

                    <td className="py-3">
                      {
                        detection.type
                      }
                    </td>

                    <td className="py-3">

                      {Math.round(
                        detection.confidence *
                          100
                      )}
                      %

                    </td>

                    <td className="py-3 font-mono text-xs">

                      [
                      {
                        detection.bbox?.join(
                          ", "
                        )
                      }
                      ]

                    </td>

                  </tr>
                )
              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}