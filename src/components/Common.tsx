import logo from "../assets/logo.svg";

export interface StoryProps {
  forSelf: boolean;
}

export function PhotoPlaceholder({
  className = "",
  reveal = false,
}: {
  className?: string;
  reveal?: boolean;
}) {
  return (
    <div
      data-reveal={reveal ? "media" : undefined}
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
      <img
        src={logo}
        width="128"
        height="30"
        className="w-24 min-[360px]:w-28 sm:w-32 md:w-36"
        alt="Silver AI"
      />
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
    <div className="grid justify-items-start gap-3">
      <p data-reveal="rise" className={`eyebrow ${dark ? "text-white" : ""}`}>
        {label}
      </p>
      <h2 data-reveal="title" className="headline text-balance">
        {title}
      </h2>
      {intro && (
        <p
          data-reveal="copy"
          className={`max-w-[58ch] text-[1.0625rem]/[1.45] lg:text-xl/[1.45] ${dark ? "" : "text-(--body)"}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
