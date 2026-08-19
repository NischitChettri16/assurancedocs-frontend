import {
ScanText,
Link2,
ShieldCheck,
BadgeCheck,
FileWarning,
Brain,
} from "lucide-react";

const features = [
{
icon: ScanText,
title: "OCR Extraction",
description:
"Extract student names, course names, certificate IDs, issue dates, and verification URLs automatically.",
},
{
icon: Link2,
title: "URL Verification",
description:
"Validate certificates directly against Coursera, Udemy, and other supported platforms.",
},
{
icon: BadgeCheck,
title: "Logo Detection",
description:
"Detect and validate platform logos, official seals, and certificate branding.",
},
{
icon: ShieldCheck,
title: "Signature Analysis",
description:
"Identify signatures and verify certificate visual authenticity.",
},
{
icon: FileWarning,
title: "Forgery Detection",
description:
"Detect suspicious edits, missing elements, and manipulated certificates.",
},
{
icon: Brain,
title: "AI Scoring",
description:
"Generate an authenticity score with detailed validation results.",
},
];

export default function Features() {
return ( <section
   id="features"
   className="bg-white py-24"
 > <div className="mx-auto max-w-7xl px-6">


    <div className="mb-16 text-center">

      <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-600">
        Features
      </span>

      <h2 className="mt-6 text-4xl font-bold text-slate-900">
        Everything Needed To Verify
        Certificates Securely
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
        AssuranceDocs AI combines OCR, visual
        analysis, URL validation, and machine
        learning to detect fraudulent credentials.
      </p>

    </div>

    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

      {features.map((feature) => {
        const Icon = feature.icon;

        return (
          <div
            key={feature.title}
            className="group rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl"
          >
            <div className="mb-6 inline-flex rounded-2xl bg-blue-100 p-4 text-blue-600">
              <Icon size={28} />
            </div>

            <h3 className="mb-3 text-xl font-bold text-slate-900">
              {feature.title}
            </h3>

            <p className="text-slate-600">
              {feature.description}
            </p>
          </div>
        );
      })}

    </div>
  </div>
</section>


);
}
