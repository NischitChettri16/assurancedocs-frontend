import { ArrowRight } from "lucide-react";

export default function CTABanner() {
return ( <section className="py-24"> <div className="mx-auto max-w-7xl px-6">

    <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-12 text-white">

      <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

      <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-3xl" />

      <div className="relative z-10 text-center">

        <h2 className="text-4xl font-bold lg:text-5xl">
          Ready to Eliminate
          <br />
          Certificate Fraud?
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
          Verify certificates instantly using
          OCR, URL validation, AI-powered
          authenticity scoring, and visual
          verification.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

          <button className="rounded-xl bg-white px-8 py-4 font-semibold text-blue-600 transition hover:bg-slate-100">
            Start Free Trial
          </button>

          <button className="flex items-center gap-2 rounded-xl border border-white/30 px-8 py-4 font-semibold transition hover:bg-white/10">
            Schedule Demo
            <ArrowRight size={18} />
          </button>

        </div>

      </div>

    </div>

  </div>
</section>


);
}
