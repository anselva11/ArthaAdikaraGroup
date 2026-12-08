import Link from "next/link";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
  href?: string;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  href = "/",
}: BrandLogoProps) {
  const isLight = variant === "light";
  const iconDim = size === "sm" ? 32 : 38;

  const content = (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Globe & Ascending Arrows Mark inspired by Artha Adikara brand emblem */}
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={`aa-sphere-${variant}`}
            x1="10"
            y1="8"
            x2="54"
            y2="56"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={isLight ? "#2F5F91" : "#173B65"} />
            <stop offset="100%" stopColor={isLight ? "#173B65" : "#0B1F3A"} />
          </linearGradient>
        </defs>
        <circle
          cx="33"
          cy="32"
          r="24"
          fill={`url(#aa-sphere-${variant})`}
          stroke={isLight ? "rgba(255,255,255,0.28)" : "rgba(11,31,58,0.12)"}
          strokeWidth="1.5"
        />
        {/* Sweeping outer orbit arc */}
        <path
          d="M11 26C10 38 19 48 33 48"
          stroke={isLight ? "#FFFFFF" : "#2F5F91"}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Ascending dynamic ribbon bands */}
        <path
          d="M13 43C22 43 32 37 42 25L39 22.5L48.5 20L46.5 29.5L44 27.5C34 39.5 23 46.5 13 46.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M18 50C26.5 48.5 35.5 42.5 44 33L47 35.5C38 45.5 28 51.5 18 53Z"
          fill={isLight ? "#CBD5E1" : "#E2E8F0"}
          fillOpacity="0.92"
        />
        <path
          d="M25 54.5C32.5 52.5 39.5 47.5 46 40.5L48.5 42.5C41.5 50 34 55 25 56.5Z"
          fill={isLight ? "#94A3B8" : "#CBD5E1"}
          fillOpacity="0.85"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[0.06em] ${
            size === "sm" ? "text-[14px]" : "text-[15px] sm:text-[16px]"
          } ${isLight ? "text-white" : "text-[#0B1F3A]"}`}
        >
          ARTHA ADIKARA
        </span>
        <span
          className={`mt-1 text-[9.5px] font-semibold tracking-[0.26em] uppercase ${
            isLight ? "text-slate-300" : "text-[#2F5F91]"
          }`}
        >
          GROUP
        </span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      aria-label="Artha Adikara Group — Home"
      className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F5F91] rounded-sm"
    >
      {content}
    </Link>
  );
}
