import {
UploadCloud,
ShieldCheck,
BadgeCheck,
Link2,
ScanSearch,
} from "lucide-react";

export default function DemoSection() {
return ( <section className="bg-white py-24"> <div className="mx-auto max-w-7xl px-6">


    <div className="mb-16 text-center">

      <span className="rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-purple-600">
        AI Verification Demo
      </span>

      <h2 className="mt-6 text-4xl font-bold text-slate-900">
        See How Verification Works
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
        Upload a certificate and receive an
        authenticity score within seconds.
      </p>

    </div>

    <div className="grid gap-10 lg:grid-cols-2">

      {/* Upload Card */}

      <div className="rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50 p-10">

        <div className="flex flex-col items-center text-center">

          <div className="mb-6 rounded-3xl bg-blue-100 p-6 text-blue-600">
            <UploadCloud size={48} />
          </div>

          <h3 className="text-2xl font-bold text-slate-900">
            Upload Certificate
          </h3>

          <p className="mt-3 text-slate-600">
            Drag & drop certificate image
            or upload PDF document.
          </p>

          <button className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
            Browse Files
          </button>

        </div>

      </div>

      {/* Result Card */}

      <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-2xl">

        <div className="mb-6 flex items-center justify-between">

          <h3 className="text-xl font-bold">
            Verification Result
          </h3>

          <span className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold">
            GENUINE
          </span>

        </div>

        <div className="mb-8 rounded-2xl bg-slate-800 p-6">

          <p className="text-sm text-slate-400">
            Authenticity Score
          </p>

          <h2 className="mt-2 text-6xl font-extrabold text-green-400">
            98%
          </h2>

        </div>

        <div className="space-y-4">

          <div className="flex items-center gap-3 rounded-xl bg-slate-800 p-4">
            <Link2 size={18} />
            <span>URL Verified</span>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-slate-800 p-4">
            <BadgeCheck size={18} />
            <span>Logo Detected</span>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-slate-800 p-4">
            <ShieldCheck size={18} />
            <span>Signature Validated</span>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-slate-800 p-4">
            <ScanSearch size={18} />
            <span>Course Information Matched</span>
          </div>

        </div>

        <div className="mt-8 rounded-2xl bg-green-500/20 p-4 text-green-300">
          Certificate successfully verified
          against platform records.
        </div>

      </div>

    </div>
  </div>
</section>


);
}
