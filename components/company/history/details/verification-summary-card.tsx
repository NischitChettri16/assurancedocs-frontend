interface Props {
  verification: any;
}

export default function VerificationSummaryCard({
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
          mb-4
          text-lg
          font-semibold
        "
      >
        Summary
      </h3>

      <div className="space-y-3">

        <p>
          <strong>
            Student:
          </strong>{" "}
          {
            verification.student_name
          }
        </p>

        <p>
          <strong>
            Course:
          </strong>{" "}
          {
            verification.course_name
          }
        </p>

        <p>
          <strong>
            Platform:
          </strong>{" "}
          {
            verification.platform
          }
        </p>

      </div>

    </div>
  );
}