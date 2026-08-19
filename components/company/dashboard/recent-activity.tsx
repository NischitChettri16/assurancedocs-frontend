"use client";

export default function RecentActivity() {
  const activities = [
    {
      id: 1,
      text: "John verified a certificate",
    },
    {
      id: 2,
      text: "Sarah joined as HR",
    },
    {
      id: 3,
      text: "Michael verified a certificate",
    },
  ];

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
          mb-4
          text-lg
          font-semibold
          text-slate-900
        "
      >
        Recent Activity
      </h3>

      <div className="space-y-3">
        {activities.map(
          (activity) => (
            <div
              key={activity.id}
              className="
                border-b
                border-slate-100
                pb-3
                text-sm
                text-slate-600
                last:border-b-0
              "
            >
              {activity.text}
            </div>
          )
        )}
      </div>
    </div>
  );
}