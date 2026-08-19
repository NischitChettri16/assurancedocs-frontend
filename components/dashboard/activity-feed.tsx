import {
Upload,
ScanText,
Link2,
BadgeCheck,
PenTool,
ShieldCheck,
} from "lucide-react";

const activities = [
{
icon: Upload,
title: "Certificate Uploaded",
time: "10:42 AM",
},
{
icon: ScanText,
title: "OCR Extraction Completed",
time: "10:42 AM",
},
{
icon: Link2,
title: "URL Verification Passed",
time: "10:42 AM",
},
{
icon: BadgeCheck,
title: "Logo Detection Completed",
time: "10:43 AM",
},
{
icon: PenTool,
title: "Signature Verification Passed",
time: "10:43 AM",
},
{
icon: ShieldCheck,
title: "Authenticity Score Generated",
time: "10:43 AM",
},
];

export default function ActivityFeed() {
return ( <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm">
  <div className="mb-6">

    <h2 className="text-2xl font-bold">
      Verification Activity
    </h2>

    <p className="text-slate-500">
      Real-time verification workflow
    </p>

  </div>

  <div className="space-y-6">

    {activities.map((activity, index) => {
      const Icon = activity.icon;

      return (
        <div
          key={index}
          className="flex items-start gap-4"
        >

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50">

            <Icon
              size={22}
              className="text-blue-600"
            />

          </div>

          <div className="flex-1">

            <h3 className="font-semibold">
              {activity.title}
            </h3>

            <p className="text-sm text-slate-500">
              {activity.time}
            </p>

          </div>

        </div>
      );
    })}

  </div>

</div>


);
}
