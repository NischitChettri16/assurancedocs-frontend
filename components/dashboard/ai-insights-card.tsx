import {
CheckCircle2,
AlertTriangle,
ShieldAlert,
} from "lucide-react";

export default function AIInsightsCard() {
return ( <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
  <div className="mb-6">

    <h2 className="text-2xl font-bold">
      AI Fraud Insights
    </h2>

    <p className="text-slate-500">
      Generated from OCR, URL verification,
      logo detection, and signature analysis.
    </p>

  </div>

  <div className="grid gap-8 lg:grid-cols-2">

    <div>

      <h3 className="mb-4 text-lg font-semibold">
        Verification Findings
      </h3>

      <div className="space-y-4">

        <div className="flex items-center gap-3">

          <CheckCircle2
            size={20}
            className="text-emerald-500"
          />

          <span>
            Verification URL reachable
          </span>

        </div>

        <div className="flex items-center gap-3">

          <CheckCircle2
            size={20}
            className="text-emerald-500"
          />

          <span>
            Course name matched official record
          </span>

        </div>

        <div className="flex items-center gap-3">

          <CheckCircle2
            size={20}
            className="text-emerald-500"
          />

          <span>
            Official provider logo detected
          </span>

        </div>

        <div className="flex items-center gap-3">

          <CheckCircle2
            size={20}
            className="text-emerald-500"
          />

          <span>
            Signature detected
          </span>

        </div>

        <div className="flex items-center gap-3">

          <CheckCircle2
            size={20}
            className="text-emerald-500"
          />

          <span>
            Layout pattern consistent
          </span>

        </div>

      </div>

    </div>

    <div>

      <h3 className="mb-4 text-lg font-semibold">
        Risk Factors
      </h3>

      <div className="rounded-2xl bg-emerald-50 p-6">

        <ShieldAlert
          size={30}
          className="mb-4 text-emerald-600"
        />

        <h4 className="text-lg font-semibold text-emerald-700">
          No Risks Detected
        </h4>

        <p className="mt-2 text-sm text-slate-600">
          All verification checks passed.
          Certificate appears authentic
          and consistent with provider
          records.
        </p>

      </div>

      <div className="mt-4 rounded-2xl bg-slate-50 p-5">

        <h4 className="font-semibold">
          AI Confidence
        </h4>

        <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">

          <div className="h-full w-[97%] rounded-full bg-emerald-500" />

        </div>

        <p className="mt-2 text-sm text-slate-500">
          97% confidence
        </p>

      </div>

    </div>

  </div>

</div>


);
}
