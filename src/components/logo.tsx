import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Red Panda Guide logo"
      >
        {/* Ears */}
        <path d="M28 22 L22 8 L38 18 Z" fill="#c4622d" />
        <path d="M24 12 L22 8 L28 14 Z" fill="#f5f0e8" />
        <path d="M72 22 L78 8 L62 18 Z" fill="#c4622d" />
        <path d="M76 12 L78 8 L72 14 Z" fill="#f5f0e8" />

        {/* Head */}
        <ellipse cx="50" cy="52" rx="32" ry="30" fill="#c4622d" />

        {/* Cheek fluff */}
        <circle cx="22" cy="56" r="10" fill="#c4622d" />
        <circle cx="78" cy="56" r="10" fill="#c4622d" />

        {/* White tear tracks */}
        <path
          d="M32 44 Q28 54 30 66 Q32 72 36 68 Q38 62 36 52 Q34 44 32 44"
          fill="#f5f0e8"
        />
        <path
          d="M68 44 Q72 54 70 66 Q68 72 64 68 Q62 62 64 52 Q66 44 68 44"
          fill="#f5f0e8"
        />

        {/* Muzzle */}
        <ellipse cx="50" cy="62" rx="14" ry="10" fill="#f5f0e8" />

        {/* Nose */}
        <ellipse cx="50" cy="58" rx="5" ry="3.5" fill="#3d2b1f" />

        {/* Eyes */}
        <circle cx="38" cy="46" r="4.5" fill="#3d2b1f" />
        <circle cx="40" cy="44" r="1.5" fill="#f5f0e8" />
        <circle cx="62" cy="46" r="4.5" fill="#3d2b1f" />
        <circle cx="64" cy="44" r="1.5" fill="#f5f0e8" />
      </svg>
      <span className="hidden sm:inline text-sm font-medium tracking-tight text-charcoal">
        redpandaguide
      </span>
    </Link>
  );
}
