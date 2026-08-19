"use client";

import {
CheckCircle2,
AlertTriangle,
FileBadge2,
XCircle,
Loader2,
} from "lucide-react";

interface VerificationResult {
platform?: {
platform: string;
};

fields?: {
student_name?: string;
course_name?: string;
verification_url?: string;
};

result?: {
score: number;
decision: string;
};
}

interface Props {
result: VerificationResult | null;
isProcessing?: boolean;
progress?: number;
status?: string;
}

export default function VerificationResultCard({
result,
isProcessing = false,
progress = 0,
status = "",
}: Props) {

const statusLabels: Record<string, string> = {
PENDING: "Waiting in queue",
PROCESSING: "Processing certificate",
OCR: "Extracting text from certificate",
URL_VALIDATION: "Validating certificate URL",
LOGO_DETECTION: "Detecting organization logos",
SIGNATURE_DETECTION: "Detecting signatures",
SCORING: "Calculating authenticity score",
COMPLETED: "Verification completed",
FAILED: "Verification failed",
};

// ----------------------------------
// PROCESSING STATE
// ----------------------------------

if (isProcessing) {


return (
  <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm">

    <div className="flex items-center gap-3">

      <Loader2
        className="
          animate-spin
          text-blue-600
        "
        size={28}
      />

      <div>

        <h2 className="text-2xl font-bold">
          Verification In Progress
        </h2>

        <p className="text-slate-500">
          Please wait while we analyze the certificate
        </p>

      </div>

    </div>

    <div className="mt-8">

      <div className="mb-2 flex justify-between">

        <span className="font-medium">
          {statusLabels[status] || status}
        </span>

        <span className="font-semibold">
          {progress}%
        </span>

      </div>

      <div className="h-4 overflow-hidden rounded-full bg-slate-200">

        <div
          className="
            h-full
            bg-blue-600
            transition-all
            duration-500
          "
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

    </div>

    <div className="mt-8 space-y-4">

      <div
        className={`flex items-center gap-3 ${
          progress >= 20
            ? "text-emerald-600"
            : "text-slate-400"
        }`}
      >
        <CheckCircle2 size={18} />
        OCR Extraction
      </div>

      <div
        className={`flex items-center gap-3 ${
          progress >= 40
            ? "text-emerald-600"
            : "text-slate-400"
        }`}
      >
        <CheckCircle2 size={18} />
        URL Validation
      </div>

      <div
        className={`flex items-center gap-3 ${
          progress >= 60
            ? "text-emerald-600"
            : "text-slate-400"
        }`}
      >
        <CheckCircle2 size={18} />
        Logo Detection
      </div>

      <div
        className={`flex items-center gap-3 ${
          progress >= 80
            ? "text-emerald-600"
            : "text-slate-400"
        }`}
      >
        <CheckCircle2 size={18} />
        Signature Detection
      </div>

      <div
        className={`flex items-center gap-3 ${
          progress >= 95
            ? "text-emerald-600"
            : "text-slate-400"
        }`}
      >
        <CheckCircle2 size={18} />
        Authenticity Scoring
      </div>

    </div>

  </div>
);


}

// ----------------------------------
// EMPTY STATE
// ----------------------------------

if (!result) {


return (
  <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm">

    <div className="flex flex-col items-center py-12">

      <FileBadge2
        size={72}
        className="text-slate-300"
      />

      <h3 className="mt-5 text-xl font-semibold">
        No Verification Result
      </h3>

      <p className="mt-2 text-center text-slate-500">
        Upload a certificate to start verification.
      </p>

    </div>

  </div>
);


}

// ----------------------------------
// RESULT STATE
// ----------------------------------

const score =
result.result?.score ?? 0;

const decision =
result.result?.decision ??
"UNKNOWN";

const isGenuine =
decision === "GENUINE";

const isSuspicious =
decision === "SUSPICIOUS";

const statusColor = isGenuine
? "text-emerald-600"
: isSuspicious
? "text-amber-600"
: "text-red-600";

const statusBg = isGenuine
? "bg-emerald-50"
: isSuspicious
? "bg-amber-50"
: "bg-red-50";

const riskLevel =
score >= 80
? "Low"
: score >= 50
? "Medium"
: "High";

return ( <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm">


  <div className="flex items-center justify-between">

    <div>

      <h2 className="text-2xl font-bold">
        Verification Result
      </h2>

      <p className="text-slate-500">
        Latest certificate verification
      </p>

    </div>

    {isGenuine ? (
      <CheckCircle2
        size={40}
        className="text-emerald-500"
      />
    ) : isSuspicious ? (
      <AlertTriangle
        size={40}
        className="text-amber-500"
      />
    ) : (
      <XCircle
        size={40}
        className="text-red-500"
      />
    )}

  </div>

  <div className="mt-8 grid gap-6 md:grid-cols-2">

    <div>

      <p className="text-sm text-slate-500">
        Candidate
      </p>

      <h3 className="mt-1 text-lg font-semibold">
        {result.fields?.student_name ?? "-"}
      </h3>

    </div>

    <div>

      <p className="text-sm text-slate-500">
        Provider
      </p>

      <h3 className="mt-1 text-lg font-semibold capitalize">
        {result.platform?.platform ?? "-"}
      </h3>

    </div>

    <div>

      <p className="text-sm text-slate-500">
        Certificate
      </p>

      <h3 className="mt-1 text-lg font-semibold">
        {result.fields?.course_name ?? "-"}
      </h3>

    </div>

    <div>

      <p className="text-sm text-slate-500">
        Verification URL
      </p>

      <h3 className="mt-1 truncate text-sm font-medium text-blue-600">
        {result.fields?.verification_url ??
          "Not Found"}
      </h3>

    </div>

  </div>

  <div className="mt-8 grid gap-4 md:grid-cols-3">

    <div className="rounded-2xl bg-slate-50 p-5">

      <FileBadge2
        className="mb-3 text-blue-600"
      />

      <p className="text-sm text-slate-500">
        Authenticity Score
      </p>

      <h3 className="text-3xl font-bold">
        {score}%
      </h3>

    </div>

    <div className={`rounded-2xl p-5 ${statusBg}`}>

      <p className="text-sm text-slate-500">
        Status
      </p>

      <h3
        className={`text-2xl font-bold ${statusColor}`}
      >
        {decision}
      </h3>

    </div>

    <div className="rounded-2xl bg-slate-50 p-5">

      <p className="text-sm text-slate-500">
        Risk Level
      </p>

      <h3 className="text-2xl font-bold">
        {riskLevel}
      </h3>

    </div>

  </div>

</div>


);
}
