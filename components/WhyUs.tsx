const reasons = [
  {
    title: "Specialist, not generalist",
    description:
      "Landing pages are all I do — every project benefits from that focus.",
  },
  {
    title: "Built to convert",
    description:
      "Business-focused layouts with clear sections that explain your offer — not just pretty designs.",
  },
  {
    title: "Clear communication",
    description:
      "Fast, organized and beginner-friendly — no jargon, no surprises.",
  },
];

export default function WhyUs() {
  return (
    <section id="why" className="bg-navy-900 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-400">
            Why LaunchNest
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            One thing, done well
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-2xl border border-navy-700 bg-navy-800 p-7"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="m5 13 4 4L19 7" />
                </svg>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">
                {reason.title}
              </h3>
              <p className="mt-2 leading-relaxed text-navy-200">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        <figure className="mt-12 rounded-2xl border-l-4 border-orange-500 bg-navy-800 p-7">
          <blockquote className="text-lg font-medium leading-relaxed text-navy-100">
            “Focused exclusively on landing pages — no backend systems or
            complex web apps. One thing, done well.”
          </blockquote>
          <figcaption className="mt-3 text-sm font-semibold text-navy-300">
            The LaunchNest promise
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
