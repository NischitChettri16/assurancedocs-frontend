"use client";

import Image from "next/image";
import { Download } from "lucide-react";

interface Props {
  verification: any;
  handleDownload:(previewUrl:string)=>void
}

export default function CertificatePreviewCard({
  verification,
  handleDownload,
}: Props) {

  const certificateUrl =
    verification?.certificate;
    console.log("certificate url:",certificateUrl);
    const previewUrl=process.env.NEXT_PUBLIC_API_URL + verification?.certificate
    console.log("preview url: ",previewUrl);


  return (

    <div
      className="
        rounded-3xl
        bg-white
        p-6
        shadow-sm
      "
    >

      <div
        className="
          mb-6
          flex
          items-center
          justify-between
        "
      >

        <h3
          className="
            text-lg
            font-semibold
          "
        >
          Certificate Preview
        </h3>

        {certificateUrl && (

<button
  onClick={()=>handleDownload(previewUrl)}
  className="
    flex items-center gap-2
    rounded-xl
    bg-blue-600
    px-4 py-2
    text-white
  "
>
  <Download size={18} />
  Download
</button>

        )}

      </div>

      {certificateUrl ? (

        <div
          className="
            overflow-hidden
            rounded-2xl
            border
            border-slate-200
            bg-slate-50
          "
        >

          <img
            src={previewUrl}
            alt="Certificate"
            width={1200}
            height={800}
            className="
              max-h-[700px]
              w-full
              object-contain
            "
          />

        </div>

      ) : (

        <div
          className="
            flex
            h-72
            items-center
            justify-center
            rounded-2xl
            border
            border-dashed
            border-slate-300
            bg-slate-50
          "
        >

          <p
            className="
              text-slate-500
            "
          >
            No certificate image available
          </p>

        </div>

      )}

    </div>
  );
}