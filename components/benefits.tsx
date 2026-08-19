import {
Shield,
Clock3,
CheckCircle2,
Lock,
} from "lucide-react";

const benefits = [
{
icon: Shield,
title: "Reduce Hiring Fraud",
description:
"Automatically identify forged certificates, fake credentials, and manipulated documents before onboarding candidates.",
},
{
icon: Clock3,
title: "Save Verification Time",
description:
"Replace manual certificate checks with automated AI validation that completes in seconds.",
},
{
icon: CheckCircle2,
title: "Improve Hiring Confidence",
description:
"Verify candidate achievements against official certificate sources and authenticity indicators.",
},
{
icon: Lock,
title: "Enterprise Security",
description:
"Protect sensitive candidate information with secure processing and enterprise-grade architecture.",
},
];

export default function Benefits() {
return ( <section className="bg-slate-50 py-24"> <div className="mx-auto max-w-7xl px-6">


    <div className="mb-16 text-center">

      <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-600">
        Benefits
      </span>

      <h2 className="mt-6 text-4xl font-bold text-slate-900">
        Why HR Teams Choose AssuranceDocs AI
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-600">
        Trusted by recruiters and organizations
        to validate certificates faster, reduce
        fraud risk, and improve hiring decisions.
      </p>

    </div>

    <div className="grid gap-8 md:grid-cols-2">

      {benefits.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-3xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="mb-6 inline-flex rounded-2xl bg-blue-100 p-4 text-blue-600">
              <Icon size={28} />
            </div>

            <h3 className="mb-3 text-2xl font-bold text-slate-900">
              {item.title}
            </h3>

            <p className="text-slate-600">
              {item.description}
            </p>
          </div>
        );
      })}

    </div>

  </div>
</section>


);
}
