"use client";

interface StatsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
}

export default function StatsCard({
  title,
  value,
  subtitle,
}: StatsCardProps) {
  return (
    <div
      className="
        rounded-2xl
        border
        border-slate-200
        bg-white
        p-6
        shadow-sm
      "
    >
      <p
        className="
          text-sm
          text-slate-500
        "
      >
        {title}
      </p>

      <h3
        className="
          mt-2
          text-3xl
          font-bold
        "
      >
        {value}
      </h3>

      {subtitle && (
        <p
          className="
            mt-2
            text-sm
            text-slate-500
          "
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}