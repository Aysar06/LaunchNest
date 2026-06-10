// Adapted from 21st.dev "Shimmer Button" (via Magic MCP)
import { ReactNode } from "react";

type ShimmerButtonProps = {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
};

export default function ShimmerButton({
  href,
  children,
  external = false,
  className = "",
}: ShimmerButtonProps) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-orange-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition-all duration-300 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/40 active:scale-95 ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 ease-in-out group-hover:translate-x-full motion-reduce:transition-none"
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </a>
  );
}
