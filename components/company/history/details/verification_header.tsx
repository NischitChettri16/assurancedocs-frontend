interface Props {
  verification: any;
}

export default function VerificationHeader({
  verification,
}: Props) {

  return (

    <div>

      <h1
        className="
          text-3xl
          font-bold
        "
      >
        Verification Details
      </h1>

      <p
        className="
          mt-2
          text-slate-500
        "
      >
        {
          verification?.student_name
        }
      </p>

    </div>
  );
}