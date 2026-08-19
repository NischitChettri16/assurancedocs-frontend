const testimonials = [
{
name: "Sarah Johnson",
role: "HR Manager",
company: "TechCorp",
quote:
"AssuranceDocs AI reduced our certificate verification time from hours to seconds.",
},
{
name: "Michael Chen",
role: "Talent Acquisition Lead",
company: "Innovate Inc",
quote:
"We detected multiple fraudulent certificates during recruitment using AssuranceDocs AI.",
},
{
name: "Emma Rodriguez",
role: "Recruitment Specialist",
company: "Global Talent",
quote:
"The authenticity score and validation reports have become part of our hiring workflow.",
},
];

export default function Testimonials() {
return ( <section className="bg-white py-24"> <div className="mx-auto max-w-7xl px-6">

    <div className="mb-16 text-center">

      <span className="rounded-full bg-yellow-100 px-4 py-2 text-sm font-medium text-yellow-700">
        Testimonials
      </span>

      <h2 className="mt-6 text-4xl font-bold text-slate-900">
        Trusted By HR Professionals
      </h2>

    </div>

    <div className="grid gap-8 lg:grid-cols-3">

      {testimonials.map((item) => (
        <div
          key={item.name}
          className="rounded-3xl border bg-white p-8 shadow-sm"
        >
          <p className="mb-6 text-slate-600">
            "{item.quote}"
          </p>

          <h4 className="font-bold text-slate-900">
            {item.name}
          </h4>

          <p className="text-sm text-slate-500">
            {item.role}
          </p>

          <p className="text-sm text-blue-600">
            {item.company}
          </p>
        </div>
      ))}

    </div>

  </div>
</section>


);
}
