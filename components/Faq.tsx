const faqs = [
  {
    question: "What exactly do you build?",
    answer:
      "Complete landing pages in React / Next.js: hero, pricing, testimonial, FAQ, call-to-action and contact form sections. I focus exclusively on landing pages — no backend systems or complex web apps. One thing, done well.",
  },
  {
    question: "Will my page work well on phones?",
    answer:
      "Yes — every page is designed mobile-first. Most of your visitors will arrive on a phone, so smooth mobile layouts and fast load times are the starting point, not an afterthought.",
  },
  {
    question: "Is SEO included?",
    answer:
      "Your page is built with an SEO-friendly structure: semantic markup, clear headings and proper metadata, so search engines can understand and rank your content.",
  },
  {
    question: "I'm not technical. Will I understand what's going on?",
    answer:
      "Absolutely. I explain everything in plain, beginner-friendly language — no jargon, no surprises. You'll always know what's happening and why.",
  },
  {
    question: "Can you help me get the page online?",
    answer:
      "Yes — deployment guidance is part of the service. I'll walk you through getting your page live and hand everything over clearly.",
  },
  {
    question: "Where are you based? Can we work remotely?",
    answer:
      "I'm based in Brasília, Brazil and work with clients worldwide. Everything happens remotely over WhatsApp and email, fast and organized.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-600">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Questions, answered plainly
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-navy-100 bg-white open:border-orange-300 open:shadow-lg open:shadow-navy-900/5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-6 font-semibold text-navy-900">
                {faq.question}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 shrink-0 text-orange-500 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <p className="px-6 pb-6 leading-relaxed text-navy-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
