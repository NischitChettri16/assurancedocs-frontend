"use client";

interface UsageCardProps {
  used: number;
  limit: number;
}

export default function UsageCard({
  used,
  limit,
}: UsageCardProps) {
  const percentage =
    Math.min(
      (used / limit) * 100,
      100
    );

  return (
    <div
      className="
        rounded-2xl
        border border-slate-200
        bg-white
        p-6
      "
    >
      <div
        className="
          flex items-center
          justify-between
        "
      >
        <h3
          className="
            text-lg
            font-semibold
          "
        >
          Verification Usage
        </h3>

        <span
          className="
            text-sm
            text-slate-500
          "
        >
          {used} / {limit}
        </span>
      </div>

      <div
        className="
          mt-4
          h-3
          overflow-hidden
          rounded-full
          bg-slate-100
        "
      >
        <div
          className="
            h-full
            rounded-full
            bg-blue-600
          "
          style={{
            width:
              `${percentage}%`,
          }}
        />
      </div>

      <p
        className="
          mt-3
          text-sm
          text-slate-500
        "
      >
        {percentage.toFixed(0)}%
        of monthly limit used
      </p>
    </div>
  );
}