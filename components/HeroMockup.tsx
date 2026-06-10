export default function HeroMockup() {
  return (
    <div aria-hidden="true" className="relative">
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-2xl shadow-navy-900/15 ring-1 ring-navy-100">
        <div className="flex items-center gap-2 border-b border-navy-100 bg-navy-50 px-5 py-3.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <div className="ml-3 flex h-7 flex-1 items-center gap-2 rounded-full bg-white px-4 ring-1 ring-navy-100">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3 text-navy-300">
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            <span className="text-xs font-medium text-navy-400">launchnest.com</span>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                <path d="M3.5 12.5a8.5 8.5 0 0 0 17 0" stroke="#0e1b33" strokeWidth="2" strokeLinecap="round" />
                <path d="M7 13a5 5 0 0 0 10 0" stroke="#0e1b33" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 12c1-3.5 3.5-6 7-7.5" stroke="#f5921e" strokeWidth="2" strokeLinecap="round" />
                <path d="m16.2 3.6 3.8.6-1.5 3.6" stroke="#f5921e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div className="h-2.5 w-16 rounded-full bg-navy-800" />
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden h-2 w-10 rounded-full bg-navy-200 sm:block" />
              <div className="hidden h-2 w-10 rounded-full bg-navy-200 sm:block" />
              <div className="h-7 w-20 rounded-full bg-orange-500" />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:items-center">
            <div className="min-w-0">
              <div className="h-3 w-24 rounded-full bg-orange-100" />
              <div className="mt-3 h-4 w-full rounded-full bg-navy-900" />
              <div className="mt-2 h-4 w-4/5 rounded-full bg-navy-900" />
              <div className="mt-4 h-2.5 w-full rounded-full bg-navy-100" />
              <div className="mt-2 h-2.5 w-11/12 rounded-full bg-navy-100" />
              <div className="mt-2 h-2.5 w-2/3 rounded-full bg-navy-100" />
              <div className="mt-5 flex gap-3">
                <div className="h-9 w-20 rounded-full bg-orange-500" />
                <div className="h-9 w-20 rounded-full ring-2 ring-inset ring-navy-200" />
              </div>
            </div>

            <div className="min-w-0 rounded-2xl bg-navy-50 p-4">
              <svg viewBox="0 0 220 140" width={220} height={140} fill="none" className="h-auto w-full">
                <rect x="20" y="92" width="18" height="32" rx="4" fill="#ccd7e8" />
                <rect x="50" y="76" width="18" height="48" rx="4" fill="#a3b5d1" />
                <rect x="80" y="60" width="18" height="64" rx="4" fill="#45597f" />
                <rect x="110" y="42" width="18" height="82" rx="4" fill="#0e1b33" />
                <path
                  d="M16 110 C 60 102, 100 80, 148 50 S 186 30, 194 26"
                  stroke="#f5921e"
                  strokeWidth="6"
                  strokeLinecap="round"
                  className="animate-draw"
                />
                <path d="M184 14 204 20l-9 19z" fill="#f5921e" />
              </svg>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {[0, 1, 2].map((card) => (
              <div key={card} className="rounded-xl border border-navy-100 p-4">
                <div className="h-8 w-8 rounded-lg bg-orange-50" />
                <div className="mt-3 h-2.5 w-3/4 rounded-full bg-navy-800" />
                <div className="mt-2 h-2 w-full rounded-full bg-navy-100" />
                <div className="mt-1.5 h-2 w-5/6 rounded-full bg-navy-100" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="animate-float absolute -left-4 top-16 rounded-2xl bg-white p-4 shadow-xl shadow-navy-900/10 ring-1 ring-navy-100 sm:-left-8">
        <div className="flex items-center gap-3">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
          </span>
          <div>
            <p className="text-sm font-bold text-navy-900">New lead</p>
            <p className="text-xs font-medium text-navy-500">via landing page</p>
          </div>
        </div>
      </div>

      <div className="animate-float absolute -right-3 bottom-12 rounded-2xl bg-white p-4 shadow-xl shadow-navy-900/10 ring-1 ring-navy-100 [animation-delay:1.6s] sm:-right-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-50 text-orange-600">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <rect x="7" y="2" width="10" height="20" rx="2" />
              <path d="M12 18h.01" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-bold text-navy-900">Mobile-first</p>
            <p className="text-xs font-medium text-navy-500">sharp on any screen</p>
          </div>
        </div>
      </div>
    </div>
  );
}
