import {
Upload,
ScanSearch,
FileCheck,
} from "lucide-react";

const steps = [
{
icon: Upload,
title: "Upload Certificate",
description:
"Upload certificate images or PDFs from candidates directly into the platform.",
},
{
icon: ScanSearch,
title: "AI Verification",
description:
"OCR, URL validation, logo detection, signature analysis, and authenticity checks run automatically.",
},
{
icon: FileCheck,
title: "Get Verification Report",
description:
"Receive authenticity score, fraud indicators, extracted fields, and verification results.",
},
];

export default function HowItWorks() {
return ( <section
   id="how-it-works"
   className="bg-slate-50 py-24"
 > <div className="mx-auto max-w-7xl px-6">


    <div className="mb-16 text-center">

      <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-600">
        How It Works
      </span>

      <h2 className="mt-6 text-4xl font-bold text-slate-900">
        Verify Any Certificate
        In Three Simple Steps
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
        Reduce manual screening and validate
        certificates in seconds using AI.
      </p>

    </div>

    <div className="grid gap-10 lg:grid-cols-3">

      {steps.map((step, index) => {
        const Icon = step.icon;

        return (
          <div
            key={step.title}
            className="relative rounded-3xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
              <Icon size={30} />
            </div>

            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                {index + 1}
              </span>

              <h3 className="text-xl font-bold text-slate-900">
                {step.title}
              </h3>
            </div>

            <p className="text-slate-600">
              {step.description}
            </p>

            {index < 2 && (
              <div className="absolute -right-5 top-1/2 hidden h-1 w-10 bg-blue-200 lg:block" />
            )}
          </div>
        );
      })}

    </div>
  </div>
</section>


);
}
