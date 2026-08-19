"use client";

interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export default function SectionHeader({
  title,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div
      className="
        flex
        items-center
        justify-between
      "
    >
      <div>
        <h1
          className="
            text-3xl
            font-bold
            text-slate-900
          "
        >
          {title}
        </h1>

        {description && (
          <p
            className="
              mt-1
              text-slate-500
            "
          >
            {description}
          </p>
        )}
      </div>

      {action}
    </div>
  );
}