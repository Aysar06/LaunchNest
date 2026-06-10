import { site } from "@/lib/site";

const experience = [
  {
    role: "Front-End Developer",
    company: "GoEmpros",
    current: true,
    description:
      "Building responsive sections for business and lead-generation pages, with layouts focused on clarity, trust and conversion.",
  },
  {
    role: "Front-End Landing Page Designer",
    company: "KankaTech LLC",
    current: false,
    description:
      "Designed and developed landing page sections for digital service offers, with clear calls-to-action that support business growth.",
  },
  {
    role: "Web & Front-End Projects",
    company: "FinestFlights",
    current: false,
    description:
      "Worked in a real travel-business environment on customer-facing digital projects and service presentation.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-navy-50 py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-600">
            About
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            The developer behind LaunchNest
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-navy-600">
            Hi, I&apos;m <strong className="text-navy-900">Aisar Abou Hassan</strong> — a
            front-end developer and landing page specialist. I&apos;ve worked
            on real company projects with GoEmpros, KankaTech LLC and
            FinestFlights, and I explain everything in plain, beginner-friendly
            language for non-technical clients.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-navy-600">
            Core stack: React.js, Next.js, JavaScript, Tailwind CSS — with a
            mobile-first approach to every layout.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <p className="flex items-center gap-3 text-navy-700">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0 text-orange-600" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Zm-8 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
              </svg>
              {site.location}
            </p>
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-navy-700 transition-colors duration-200 hover:text-orange-600"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0 text-orange-600" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.84c.85 0 1.71.11 2.51.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.16.58.67.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10Z" />
              </svg>
              <span className="underline-offset-4 group-hover:underline">{site.githubHandle}</span>
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-widest text-navy-500">
            Experience
          </h3>
          <ol className="mt-6 space-y-6">
            {experience.map((job) => (
              <li
                key={job.company}
                className="rounded-2xl border border-navy-100 bg-white p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-semibold text-navy-900">{job.role}</h4>
                  {job.current && (
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-700">
                      Current
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-orange-600">
                  {job.company}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">
                  {job.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
