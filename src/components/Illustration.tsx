import { useId } from "react";

const lines = Array.from({ length: 38 }, (_, i) => i);

export function VoiceLines({ className = "" }: { className?: string }) {
  const gradient = useId();
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 640 270" fill="none">
      <defs>
        <linearGradient id={gradient}>
          <stop stopColor="#508cef" stopOpacity="0" />
          <stop offset=".26" stopColor="#4479ed" />
          <stop offset=".55" stopColor="#133cc4" />
          <stop offset=".83" stopColor="#ae82a4" />
          <stop offset="1" stopColor="#ffae6a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${gradient})`} strokeWidth="1.25">
        {lines.map((i) => (
          <path
            key={i}
            d={`M-8 ${143 + i * 0.45} C120 ${140 - i * 2} 135 ${-154 + i * 13} 273 ${148 + i * 1.6} S452 ${-125 + i * 12} 523 ${100 + i * 0.8} Q575 ${189 - i * 2.7} 650 135`}
          />
        ))}
      </g>
    </svg>
  );
}

function Voyage() {
  return (
    <>
      <circle cx="385" cy="122" r="63" fill="#fff5ce" />
      <path d="M0 114Q83 77 161 136T305 174Q357 142 449 159T640 129V330H0Z" fill="#a2afc5" />
      <path d="M0 113C120 92 214 238 335 205S520 86 640 115V330H0Z" fill="#596e9d" />
      <path d="M0 145Q64 149 130 187T330 230L640 208V400H0Z" fill="#183c7a" />
      <path d="M0 230H640V400H0Z" fill="#3777b4" />
      {lines.map((i) => (
        <path
          key={i}
          d={`M${360 + Math.sin(i * 2) * 28} ${232 + i * 4} h${48 + Math.sin(i) * 32}`}
          stroke="#fff5ce"
          strokeWidth="1.8"
        />
      ))}
      <path d="M228 293h86l-15 10h-61z" fill="#15284c" />
      <path d="M274 284h-52l52-106zM280 284h29l-29-85z" fill="#fffaf0" />
      <path d="M0 348Q140 295 288 337T640 321V400H0Z" fill="#1d528e" />
      <path d="M0 336Q190 406 403 352T640 340V400H0Z" fill="#102f63" />
    </>
  );
}

function RecordSleeve() {
  return (
    <g transform="rotate(-16 320 200)">
      <circle cx="418" cy="208" r="178" fill="#11254c" />
      {lines.map((i) => (
        <circle
          key={i}
          cx="418"
          cy="208"
          r={67 + i * 2.9}
          stroke="#b6cbf5"
          strokeOpacity=".44"
          fill="none"
        />
      ))}
      <circle cx="418" cy="208" r="61" fill="#ffb57e" />
      <circle cx="418" cy="208" r="8" fill="#122037" />
      <path d="M0 20h365v365H0z" fill="#fff3d4" />
      <path d="M0 385V20a365 365 0 0 1 365 365z" fill="#1745ce" />
      <path d="M0 385V128a257 257 0 0 1 257 257z" fill="#fb935d" />
      <path d="M0 385V229a156 156 0 0 1 156 156z" fill="#122037" />
      <circle cx="296" cy="88" r="43" fill="#eb754d" />
    </g>
  );
}

function Bloom() {
  return (
    <g transform="translate(320 200)">
      {lines.map((i) => (
        <ellipse
          key={i}
          cx="0"
          cy="-94"
          rx="29"
          ry="113"
          transform={`rotate(${(i * 360) / lines.length})`}
          stroke="#fff1cd"
          strokeWidth="2"
          fill="#ffb766"
          fillOpacity=".08"
        />
      ))}
      <circle r="77" fill="#ffba72" />
      <circle r="43" fill="#fff1cd" />
    </g>
  );
}
function Together() {
  return (
    <>
      <circle cx="242" cy="200" r="140" fill="#2551cd" />
      <circle cx="398" cy="200" r="140" fill="#ffc586" />
      <path d="M320 84a140 140 0 0 1 0 232 140 140 0 0 1 0-232" fill="#fff8d9" />
      {lines.map((i) => (
        <ellipse
          key={i}
          cx="320"
          cy="200"
          rx={246 - i * 4.8}
          ry={144 - i * 3.1}
          transform={`rotate(${i * 3.85 - 58} 320 200)`}
          stroke="#122d69"
          fill="none"
          strokeOpacity=".6"
        />
      ))}
    </>
  );
}

// Temporary illustrations occupy the same image slots as the future portraits.
export function PhotoPlaceholder({
  className = "",
  reveal = false,
  scene = "voice",
}: {
  className?: string;
  reveal?: boolean;
  scene?: "voice" | "voyage" | "music" | "together" | "orbit" | "evening";
}) {
  return (
    <div
      data-reveal={reveal ? "media" : undefined}
      aria-hidden="true"
      className={`illustration art-${scene} ${className}`}
    >
      {scene === "voice" || scene === "evening" ? (
        <VoiceLines />
      ) : (
        <svg
          aria-hidden="true"
          viewBox={scene === "orbit" ? "0 -36 640 472" : "0 0 640 400"}
          preserveAspectRatio={scene === "orbit" ? "xMidYMid meet" : "xMidYMid slice"}
        >
          {scene === "voyage" ? (
            <Voyage />
          ) : scene === "music" ? (
            <RecordSleeve />
          ) : scene === "together" ? (
            <Bloom />
          ) : (
            <Together />
          )}
        </svg>
      )}
    </div>
  );
}
