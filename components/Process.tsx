const steps = [
  {
    number: "01",
    title: "Brief",
    description:
      "Tell me about your business, your offer and your goals — in plain language, no tech talk needed.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "I structure the page around your offer: clear sections, strong calls-to-action and a layout built for trust.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Your page comes to life in React / Next.js — fast, mobile-responsive and SEO-friendly.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "I guide you through deployment and hand everything over, explained step by step.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-600">
            Process
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            From idea to live page in four clear steps
          </h2>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.number} className="relative">
              <span className="font-heading text-5xl font-bold text-orange-200">
                {step.number}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-navy-900">
                {step.title}
              </h3>
              <p className="mt-2 leading-relaxed text-navy-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
