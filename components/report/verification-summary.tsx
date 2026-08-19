import { ShieldCheck } from "lucide-react";

export default function VerificationSummary() {
return ( <div className="rounded-3xl bg-white p-6 shadow-sm">

  <ShieldCheck
    size={50}
    className="text-emerald-500"
  />

  <h2 className="mt-4 text-2xl font-bold">
    Genuine
  </h2>

  <p className="mt-2 text-slate-500">
    Certificate passed all verification
    checks.
  </p>

  <div className="mt-8">

    <p className="text-sm text-slate-500">
      Authenticity Score
    </p>

    <h3 className="mt-2 text-5xl font-bold">
      100%
    </h3>

  </div>

</div>


);
}
