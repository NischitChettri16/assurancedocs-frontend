interface Props {
  verification: any;
}

export default function AuthenticityCard({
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
        Authenticity
      </h3>

      <div
        className="
          text-5xl
          font-bold
          text-blue-600
        "
      >
        {
          verification.authenticity_score
        }%
      </div>

      <div
        className="
          mt-4
          rounded-full
          bg-green-100
          px-4
          py-2
          text-green-700
          inline-block
        "
      >
        {
          verification.decision
        }
      </div>

    </div>
  );
}