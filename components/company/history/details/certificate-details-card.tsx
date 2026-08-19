interface Props {
  verification: any;
}

export default function CertificateDetailsCard({
  verification,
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
          text-lg
          font-semibold
        "
      >
        Certificate Details
      </h3>

      <div
        className="
          space-y-5
        "
      >

        <div>

          <p
            className="
              text-sm
              text-slate-500
            "
          >
            Student Name
          </p>

          <p
            className="
              mt-1
              font-medium
            "
          >
            {
              verification?.student_name
              || "-"
            }
          </p>

        </div>

        <div>

          <p
            className="
              text-sm
              text-slate-500
            "
          >
            Course Name
          </p>

          <p
            className="
              mt-1
              font-medium
            "
          >
            {
              verification?.course_name
              || "-"
            }
          </p>

        </div>

        <div>

          <p
            className="
              text-sm
              text-slate-500
            "
          >
            Issuer
          </p>

          <p
            className="
              mt-1
              font-medium
            "
          >
            {
              verification?.issuer
              || "-"
            }
          </p>

        </div>

        <div>

          <p
            className="
              text-sm
              text-slate-500
            "
          >
            Platform
          </p>

          <p
            className="
              mt-1
              capitalize
              font-medium
            "
          >
            {
              verification?.platform
              || "-"
            }
          </p>

        </div>

        <div>

          <p
            className="
              text-sm
              text-slate-500
            "
          >
            Verification URL
          </p>

          {verification?.verification_url ? (

            <a
              href={
                verification?.verification_url
              }
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-1
                block
                break-all
                text-blue-600
                hover:underline
              "
            >
              {
                verification?.verification_url
              }
            </a>

          ) : (

            <p
              className="
                mt-1
                font-medium
              "
            >
              -
            </p>

          )}

        </div>

        <div>

          <p
            className="
              text-sm
              text-slate-500
            "
          >
            URL Validation
          </p>

          <span
            className={`
              mt-1
              inline-block
              rounded-full
              px-3
              py-1
              text-xs
              font-semibold
              ${
                verification?.url_valid
                  ? `
                    bg-emerald-100
                    text-emerald-700
                  `
                  : `
                    bg-red-100
                    text-red-700
                  `
              }
            `}
          >
            {
              verification?.url_valid
                ? "Valid"
                : "Invalid"
            }
          </span>

        </div>

        <div>

          <p
            className="
              text-sm
              text-slate-500
            "
          >
            Verification Date
          </p>

          <p
            className="
              mt-1
              font-medium
            "
          >
            {new Date(
              verification?.created_at
            ).toLocaleString()}
          </p>

        </div>

      </div>

    </div>
  );
}