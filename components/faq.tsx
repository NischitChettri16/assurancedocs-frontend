"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
{
question: "How accurate is AssuranceDocs AI?",
answer:
"AssuranceDocs AI combines OCR extraction, URL validation, logo detection, signature analysis, and authenticity scoring to provide highly reliable verification results.",
},
{
question: "Which certificate providers are supported?",
answer:
"Currently we support Coursera and Udemy certificates, with support for additional providers planned in future releases.",
},
{
question: "Can I upload PDF certificates?",
answer:
"Yes. AssuranceDocs AI supports both image files and PDF certificates for verification.",
},
{
question: "How is the authenticity score calculated?",
answer:
"The score is generated using multiple validation signals including URL verification, OCR field matching, logo consistency, signature detection, and document integrity checks.",
},
{
question: "Is candidate data secure?",
answer:
"Yes. All uploaded files are processed securely and handled according to industry-standard security practices.",
},
{
question: "Do you support enterprise integrations?",
answer:
"Yes. Enterprise plans include API access and custom integrations with HRMS, ATS, and recruitment platforms.",
},
];

export default function FAQ() {
const [openIndex, setOpenIndex] =
useState<number | null>(0);

return ( <section className="bg-white py-24"> <div className="mx-auto max-w-4xl px-6">

    <div className="mb-16 text-center">

      <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-600">
        FAQ
      </span>

      <h2 className="mt-6 text-4xl font-bold text-slate-900">
        Frequently Asked Questions
      </h2>

      <p className="mt-4 text-lg text-slate-600">
        Everything you need to know about
        AssuranceDocs AI.
      </p>

    </div>

    <div className="space-y-4">

      {faqs.map((faq, index) => (
        <div
          key={faq.question}
          className="overflow-hidden rounded-2xl border border-slate-200"
        >
          <button
            onClick={() =>
              setOpenIndex(
                openIndex === index
                  ? null
                  : index
              )
            }
            className="flex w-full items-center justify-between p-6 text-left"
          >
            <span className="text-lg font-semibold text-slate-900">
              {faq.question}
            </span>

            <ChevronDown
              className={`transition-transform ${
                openIndex === index
                  ? "rotate-180"
                  : ""
              }`}
            />
          </button>

          {openIndex === index && (
            <div className="border-t border-slate-200 px-6 py-5 text-slate-600">
              {faq.answer}
            </div>
          )}
        </div>
      ))}

    </div>

  </div>
</section>


);
}
