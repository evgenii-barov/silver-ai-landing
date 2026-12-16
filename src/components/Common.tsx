import logo from "../assets/logo.svg";

export function PhotoPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`grid place-items-center bg-linear-to-br from-white/75 via-(--mist) to-(--silver) text-[#8195b7] ${className}`}
    >
      <svg
        aria-hidden="true"
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <rect x="4" y="7" width="40" height="34" rx="6" />
        <circle cx="16" cy="18" r="4" />
        <path d="m5 35 10-9 6 6 11-12 12 13" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function Logo() {
  return (
    <a className="shrink-0" href="#top">
      <img src={logo} width="128" height="30" className="max-[370px]:w-[104px]" alt="Silver AI" />
    </a>
  );
}

export function ApplyLink({ className = "" }: { className?: string }) {
  return (
    <a className={`cta ${className}`} href="#apply">
      Хочу протестировать
    </a>
  );
}

interface HeadingProps {
  label: string;
  title: string;
  intro?: string;
  dark?: boolean;
}

export function Heading({ label, title, intro, dark }: HeadingProps) {
  return (
    <div className="grid max-w-[790px] gap-2">
      <p className={`eyebrow ${dark ? "text-white" : ""}`}>{label}</p>
      <h2 className="text-[clamp(28px,7.9vw,34px)]/[1.21] font-bold md:text-[clamp(36px,3.35vw,49px)]/[1.15]">
        {title}
      </h2>
      {intro && (
        <p
          className={`max-w-[680px] text-[17px]/[25px] lg:text-xl/[29px] ${dark ? "" : "text-(--body)"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
