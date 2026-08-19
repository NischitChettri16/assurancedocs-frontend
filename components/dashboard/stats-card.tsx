import { ReactNode } from "react";

interface StatsCardProps {
title: string;
value: string;
change: string;
icon: ReactNode;
}

export default function StatsCard({
title,
value,
change,
icon,
}: StatsCardProps) {
return ( <div className="rounded-3xl bg-white p-6 shadow-sm">

  <div className="flex items-center justify-between">

    <div>

      <p className="text-sm text-slate-500">
        {title}
      </p>

      <h3 className="mt-3 text-3xl font-bold">
        {value}
      </h3>

      <p className="mt-2 text-sm text-emerald-600">
        {change}
      </p>

    </div>

    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
      {icon}
    </div>

  </div>

</div>


);
}
