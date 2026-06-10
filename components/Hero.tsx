import { site } from "@/lib/site";
import HeroMockup from "@/components/HeroMockup";
import Marquee from "@/components/ui/Marquee";
import ShimmerButton from "@/components/ui/ShimmerButton";

const trustedBy = [
  "GoEmpros",
  "KankaTech LLC",
  "FinestFlights",
  "GoEmpros",
  "KankaTech LLC",
  "FinestFlights",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pt-18">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle,_#0e1b33_1px,_transparent_1px)] opacity-[0.06] [background-size:24px_24px]"
      />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:pb-28 lg:pt-24">
        <div className="animate-fade-up min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-4 py-1.5 text-sm font-semibold text-navy-800">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-orange-500" />
            Landing page studio · React &amp; Next.js
          </p>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
            Landing pages that turn visitors into{" "}
            <span className="text-orange-500">customers</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-600">
            LaunchNest designs and builds modern, conversion-focused landing
            pages with React and Next.js. Clean layouts, fast load times and
            smooth mobile experiences — so your business presents its offer
            clearly and turns visitors into leads.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <ShimmerButton href={site.whatsappUrl} external>
              Start your project
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </ShimmerButton>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border-2 border-navy-200 px-7 py-3.5 text-base font-semibold text-navy-800 transition-colors duration-200 hover:border-navy-900 hover:bg-navy-50"
            >
              See what I build
            </a>
          </div>

          <div className="mt-10 border-t border-navy-100 pt-6">
            <p className="text-sm font-medium text-navy-500">
              Hands-on experience from real company projects
            </p>
            <Marquee speed={25} className="mt-3">
              {trustedBy.map((name, index) => (
                <span
                  key={`${name}-${index}`}
                  className="whitespace-nowrap px-4 font-heading text-base font-semibold tracking-wide text-navy-400"
                >
                  {name}
                </span>
              ))}
            </Marquee>
          </div>
        </div>

        <div className="animate-fade-up relative min-w-0 [animation-delay:150ms]">
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-orange-100 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-10 -left-6 h-44 w-44 rounded-full bg-navy-100 blur-2xl"
          />
          <HeroMockup />
        </div>
      </div>
    </section>
  );
}
