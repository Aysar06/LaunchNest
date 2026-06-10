const services = [
  {
    title: "Complete landing pages",
    description:
      "Full landing pages designed and built in React / Next.js — from the first wireframe to the final polished page.",
    icon: (
      <path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Zm0 4h18M7 6.5h.01M10 6.5h.01" />
    ),
  },
  {
    title: "Conversion sections",
    description:
      "Hero, pricing, testimonial and FAQ sections structured to explain your offer clearly and build trust fast.",
    icon: (
      <path d="M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5" />
    ),
  },
  {
    title: "Calls-to-action & contact forms",
    description:
      "Clear CTA and contact sections that guide visitors to the next step and turn interest into leads.",
    icon: (
      <path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13" />
    ),
  },
  {
    title: "Mobile-first, responsive design",
    description:
      "Every page is built mobile-first and looks sharp on phones, tablets and desktops alike.",
    icon: (
      <path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm5 16h.01" />
    ),
  },
  {
    title: "SEO-friendly structure",
    description:
      "Semantic markup, sensible headings and metadata so search engines understand and rank your page.",
    icon: (
      <path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35" />
    ),
  },
  {
    title: "Deployment guidance",
    description:
      "Help getting your page live and explained in plain language — no jargon, no surprises.",
    icon: (
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09ZM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Zm-3-3H4s.55-3.03 2-4c1.62-1.08 5 0 5 0m0 7v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-600">
            Services
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Everything your landing page needs — nothing it doesn&apos;t
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-navy-600">
            Focused exclusively on landing pages — no backend systems or
            complex web apps. One thing, done well.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-navy-100 bg-white p-7 transition-all duration-200 hover:border-orange-300 hover:shadow-lg hover:shadow-navy-900/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-800 transition-colors duration-200 group-hover:bg-orange-50 group-hover:text-orange-600">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                  aria-hidden="true"
                >
                  {service.icon}
                </svg>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-navy-900">
                {service.title}
              </h3>
              <p className="mt-2 leading-relaxed text-navy-600">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
