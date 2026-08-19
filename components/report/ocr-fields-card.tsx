export default function OCRFieldsCard() {
const fields = [
{
label: "Platform",
value: "Coursera",
},
{
label: "Student Name",
value: "Mohamad Ahmad Tammah",
},
{
label: "Course Name",
value: "Canva for College Students",
},
{
label: "Certificate Title",
value: "CERTIFICATE",
},
{
label: "Verification URL",
value:
"https://coursera.org/verify/1W07B1WE21PY",
},
];

return ( <div className="rounded-3xl bg-white p-6 shadow-sm">

  <div className="mb-6">

    <h2 className="text-xl font-bold">
      OCR Extracted Fields
    </h2>

    <p className="mt-1 text-sm text-slate-500">
      Information extracted from the
      uploaded certificate.
    </p>

  </div>

  <div className="space-y-4">

    {fields.map((field) => (
      <div
        key={field.label}
        className="rounded-2xl border border-slate-100 p-4"
      >

        <p className="text-sm text-slate-500">
          {field.label}
        </p>

        <p className="mt-1 break-words font-semibold text-slate-900">
          {field.value}
        </p>

      </div>
    ))}

  </div>

</div>

);
}
