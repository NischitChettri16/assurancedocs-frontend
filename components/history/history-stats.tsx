interface Props {
  stats: {
    total_checks: number;
    genuine: number;
    suspicious: number;
    fraudulent: number;
  };
}

export default function HistoryStats({
  stats,
}: Props) {
   

  return (
    <div className="mb-8 grid gap-6 md:grid-cols-4">

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h3 className="text-slate-500">
          Total Checks
        </h3>

        <p className="mt-3 text-3xl font-bold">
          {stats?.total_checks}
        </p>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h3 className="text-slate-500">
          Genuine
        </h3>

        <p className="mt-3 text-3xl font-bold text-emerald-600">
          {stats?.genuine}
        </p>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h3 className="text-slate-500">
          Suspicious
        </h3>

        <p className="mt-3 text-3xl font-bold text-amber-600">
          {stats?.suspicious}
        </p>
      </div>

      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <h3 className="text-slate-500">
          Fraudulent
        </h3>

        <p className="mt-3 text-3xl font-bold text-red-600">
          {stats?.fraudulent}
        </p>
      </div>

    </div>
  );
}