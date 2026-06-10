const audiences = [
  {
    title: "Startups & small businesses",
    description: "Present your offer clearly from day one.",
    icon: (
      <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01" />
    ),
  },
  {
    title: "Coaches & consultants",
    description: "Turn your expertise into booked calls.",
    icon: (
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm14 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    ),
  },
  {
    title: "Local service providers",
    description: "Be the obvious choice in your area.",
    icon: (
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Zm-8 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
    ),
  },
  {
    title: "Travel, medical & dental",
    description: "Build trust before the first visit.",
    icon: (
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    ),
  },
  {
    title: "Personal brands & lead-gen",
    description: "Campaign pages that capture every lead.",
    icon: (
      <path d="m3 11 18-5v12L3 14v-3Zm8.6 5.4a2 2 0 1 1-3.93-.74" />
    ),
  },
];

export default function Audience() {
  return (
    <section className="bg-navy-50 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-600">
            Who it&apos;s for
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Built for businesses that live or die by their offer
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((audience) => (
            <div
              key={audience.title}
              className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-6 transition-all duration-200 hover:border-orange-300 hover:shadow-lg hover:shadow-navy-900/5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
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
                  {audience.icon}
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-navy-900">{audience.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-navy-600">
                  {audience.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
