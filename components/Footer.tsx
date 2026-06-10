import Image from "next/image";
import { site, navLinks } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-navy-100 bg-white py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 sm:px-6 md:flex-row md:justify-between">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <a href="#top" aria-label="Back to top">
            <Image
              src="/logo-nav.png"
              alt="LaunchNest logo"
              width={1380}
              height={430}
              className="h-8 w-auto"
            />
          </a>
          <p className="text-sm text-navy-500">
            Clean, conversion-focused landing pages for businesses.
          </p>
        </div>

        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-navy-600 transition-colors duration-200 hover:text-navy-900"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-center gap-2 md:items-end">
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-navy-600 transition-colors duration-200 hover:text-orange-600"
          >
            {site.githubHandle}
          </a>
          <p className="text-sm text-navy-400">
            © {new Date().getFullYear()} LaunchNest. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
