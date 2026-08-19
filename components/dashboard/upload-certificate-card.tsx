"use client";

import { UploadCloud } from "lucide-react";
import Image from "next/image";

interface UploadCertificateCardProps {
  selectedFile: File | null;
  isUploading: boolean;
  onFileSelect: (
    file: File
  ) => void;
  onVerify: () => void;
}

export default function UploadCertificateCard({
  selectedFile,
  isUploading,
  onFileSelect,
  onVerify,
}: UploadCertificateCardProps) {

 const previewUrl= selectedFile ? URL.createObjectURL(selectedFile) : null;



  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    console.log("select file: ",);

    const selectFile =
      e.target.files?.[0];

    if (!selectFile) return;
    console.log("selected file: ",selectFile)
    console.log(`instance of selected file ${typeof(selectFile)}`);

    onFileSelect(
      selectFile
    );
  };

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>
  ) => {

    e.preventDefault();

    const droppedFile =
      e.dataTransfer.files?.[0];

    if (!droppedFile) return;

    onFileSelect(
      droppedFile
    );
  };

  return (
    <div className="mt-8 rounded-3xl bg-white p-8 shadow-sm">

      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          Verify Certificate
        </h2>

        <p className="mt-2 text-slate-500">
          Upload a certificate to begin
          authenticity verification.
        </p>
      </div>

      <div
        onDragOver={(e) =>
          e.preventDefault()
        }
        onDrop={handleDrop}
        className="
          rounded-3xl
          border-2
          border-dashed
          border-slate-300
          p-12
          transition
          hover:border-blue-500
          hover:bg-blue-50
        "
      >
        <div className={
    selectedFile
      ? "grid gap-8 md:grid-cols-2 md:items-center"
      : "flex justify-center"
  }>

          <div className="flex flex-col items-center">
  <UploadCloud
    size={64}
    className="text-blue-600"
  />

  <h3 className="mt-5 text-xl font-semibold">
    Drag & Drop Certificate
  </h3>

  <p className="mt-2 text-center text-slate-500">
    PNG, JPG, JPEG
    <br />
    Maximum file size 3 MB
  </p>

  <input
    id="certificate-upload"
    type="file"
    accept=".png,.jpg,.jpeg"
    className="hidden"
    onChange={handleFileChange}
  />

  <label
    htmlFor="certificate-upload"
    className="
      mt-6
      cursor-pointer
      rounded-xl
      bg-blue-600
      px-6
      py-3
      font-medium
      text-white
      transition
      hover:bg-blue-700
    "
  >
    Browse Files
  </label>

  {selectedFile && (
    <div
      className="
        mt-4
        rounded-xl
        bg-slate-100
        px-4
        py-2
        text-sm
      "
    >
      {/* {selectedFile.name} */}
    </div>
  )}

  {selectedFile && (
    <button
      onClick={onVerify}
      disabled={isUploading}
      className="
        mt-4
        rounded-xl
        bg-green-600
        px-6
        py-3
        font-medium
        text-white
        transition
        hover:bg-green-700
        disabled:opacity-50
      "
    >
      {isUploading
        ? "Verifying..."
        : "Verify Certificate"}
    </button>
  )}
</div>

{selectedFile && previewUrl && (
  <div
    className="
      overflow-hidden
      rounded-2xl
      border
      border-slate-200
      bg-slate-50
      p-4
    "
  >
    <p
      className="
        mb-3
        text-sm
        font-medium
        text-slate-500
      "
    >
      Certificate Preview:  {selectedFile.name}
    </p>

    <Image
      src={previewUrl}
      width={100}
      height={110}
      alt="Certificate Preview"
      className="
        max-h-[400px]
        w-full
        rounded-xl
        object-contain
      "
    />
  </div>
)}

          
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm">
          OCR Extraction
        </span>

        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm">
          URL Validation
        </span>

        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm">
          Logo Detection
        </span>

        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm">
          Signature Verification
        </span>

        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm">
          Authenticity Score
        </span>
      </div>

    </div>
  );
}