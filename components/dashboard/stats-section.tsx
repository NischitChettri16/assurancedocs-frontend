import {
  ShieldCheck,
  FileCheck,
  AlertTriangle,
  XCircle,
} from "lucide-react";

import StatsCard from "./stats-card";

interface StatsData {
  total_verifications: {
    count: number;
    change: number;
    change_type: string;
  };

  genuine: {
    count: number;
    change: number;
    change_type: string;
  };

  suspicious: {
    count: number;
    change: number;
    change_type: string;
  };

  fraudulent: {
    count: number;
    change: number;
    change_type: string;
  };
}

interface Props {
  stats: StatsData | null;
  isLoading: boolean;
}

function formatChange(
  change: number
) {

  if (change > 0) {
    return `+${change}% this month`;
  }

  if (change < 0) {
    return `${change}% this month`;
  }

  return `0% this month`;
}

export default function StatsSection({
  stats,
  isLoading,
}: Props) {

  if (isLoading) {

    return (
      <div
        className="
          grid
          gap-6
          md:grid-cols-2
          xl:grid-cols-4
        "
      >

        {[1, 2, 3, 4].map(
          (item) => (

            <div
              key={item}
              className="
                h-36
                animate-pulse
                rounded-3xl
                bg-slate-100
              "
            />

          )
        )}

      </div>
    );
  }

  if (!stats) {

    return null;

  }

  return (
    <div
      className="
        grid
        gap-6
        md:grid-cols-2
        xl:grid-cols-4
      "
    >

      <StatsCard
        title="Total Verifications"
        value={
          stats.total_verifications.count.toLocaleString()
        }
        change={formatChange(
          stats.total_verifications.change
        )}
        icon={
          <ShieldCheck
            className="text-blue-600"
            size={28}
          />
        }
      />

      <StatsCard
        title="Genuine Certificates"
        value={
          stats.genuine.count.toLocaleString()
        }
        change={formatChange(
          stats.genuine.change
        )}
        icon={
          <FileCheck
            className="text-emerald-600"
            size={28}
          />
        }
      />

      <StatsCard
        title="Suspicious"
        value={
          stats.suspicious.count.toLocaleString()
        }
        change={formatChange(
          stats.suspicious.change
        )}
        icon={
          <AlertTriangle
            className="text-amber-500"
            size={28}
          />
        }
      />

      <StatsCard
        title="Fraudulent"
        value={
          stats.fraudulent.count.toLocaleString()
        }
        change={formatChange(
          stats.fraudulent.change
        )}
        icon={
          <XCircle
            className="text-red-500"
            size={28}
          />
        }
      />

    </div>
  );
}