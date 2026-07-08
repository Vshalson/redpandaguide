import { cn } from "@/lib/utils";

/**
 * Red Panda mascot — Rusty.
 * A small inline-SVG character used as a playful visual accent across the site.
 * `mood` swaps the pose/expression so each placement feels distinct.
 *
 * Placements (see specs/001-mvp-completion/image-assets.md for the full plan):
 *  - homepage hero: mood="wave" (greeting)
 *  - journey flow start: mood="point" (leading the path)
 *  - get-matched: mood="cheer" (encouraging)
 *  - content guide side margins: mood="read" / "think" (studying)
 *  - footer / 404: mood="relax"
 */
type Mood = "wave" | "cheer" | "read" | "think" | "point" | "relax";

interface RedPandaMascotProps {
  mood?: Mood;
  className?: string;
  /** Decorative by default — set a label for screen readers when the mascot conveys meaning. */
  label?: string;
}

const moodLabel: Record<Mood, string> = {
  wave: "Rusty the red panda waving hello",
  cheer: "Rusty the red panda cheering",
  read: "Rusty the red panda reading a book",
  think: "Rusty the red panda thinking",
  point: "Rusty the red panda pointing the way",
  relax: "Rusty the red panda relaxing",
};

export function RedPandaMascot({ mood = "wave", className, label }: RedPandaMascotProps) {
  const aria = label ?? moodLabel[mood];
  return (
    <svg
      viewBox="0 0 200 220"
      className={cn("h-auto w-auto", className)}
      role="img"
      aria-label={aria}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Tail (behind body) */}
      <path
        d="M150 150 Q186 140 182 178 Q178 200 158 188 Q150 180 150 150 Z"
        fill="#c4622d"
      />
      <path d="M170 156 Q182 154 180 174 Q178 184 168 178 Q164 172 170 156 Z" fill="#1e1c17" opacity="0.18" />
      <path d="M162 168 Q176 166 174 184 Q172 192 164 186 Q160 180 162 168 Z" fill="#1e1c17" opacity="0.18" />

      {/* Body */}
      <ellipse cx="100" cy="150" rx="48" ry="46" fill="#c4622d" />
      {/* Belly */}
      <ellipse cx="100" cy="160" rx="26" ry="30" fill="#f5f0e8" />

      {/* Legs */}
      <ellipse cx="78" cy="192" rx="16" ry="12" fill="#1e1c17" />
      <ellipse cx="122" cy="192" rx="16" ry="12" fill="#1e1c17" />

      {/* Head */}
      {/* Ears */}
      <path d="M58 60 L46 30 L74 44 Z" fill="#c4622d" />
      <path d="M54 50 L50 38 L66 46 Z" fill="#f5f0e8" />
      <path d="M142 60 L154 30 L126 44 Z" fill="#c4622d" />
      <path d="M146 50 L150 38 L134 46 Z" fill="#f5f0e8" />
      {/* Head shape */}
      <ellipse cx="100" cy="78" rx="52" ry="46" fill="#c4622d" />
      {/* Cheek fluff */}
      <circle cx="56" cy="86" r="14" fill="#c4622d" />
      <circle cx="144" cy="86" r="14" fill="#c4622d" />
      {/* White face mask */}
      <ellipse cx="100" cy="92" rx="38" ry="30" fill="#f5f0e8" />
      {/* Tear tracks */}
      <path d="M74 80 Q68 96 72 112 Q76 120 82 112 Q84 102 82 90 Q80 80 74 80" fill="#c4622d" />
      <path d="M126 80 Q132 96 128 112 Q124 120 118 112 Q116 102 118 90 Q120 80 126 80" fill="#c4622d" />

      {/* Muzzle */}
      <ellipse cx="100" cy="104" rx="20" ry="14" fill="#f5f0e8" />
      {/* Nose */}
      <ellipse cx="100" cy="98" rx="6" ry="4.5" fill="#1e1c17" />

      {/* Eyes — vary by mood */}
      {mood === "relax" ? (
        <>
          <path d="M82 86 q6 -4 12 0" stroke="#1e1c17" strokeWidth="3" strokeLinecap="round" />
          <path d="M106 86 q6 -4 12 0" stroke="#1e1c17" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : mood === "cheer" ? (
        <>
          <path d="M82 90 q6 -10 12 0" stroke="#1e1c17" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M106 90 q6 -10 12 0" stroke="#1e1c17" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="88" cy="88" r="6" fill="#1e1c17" />
          <circle cx="90" cy="86" r="2" fill="#f5f0e8" />
          <circle cx="112" cy="88" r="6" fill="#1e1c17" />
          <circle cx="114" cy="86" r="2" fill="#f5f0e8" />
        </>
      )}

      {/* Mouth — vary by mood */}
      {mood === "cheer" ? (
        <path d="M92 110 q8 10 16 0" stroke="#1e1c17" strokeWidth="3" strokeLinecap="round" fill="none" />
      ) : mood === "think" ? (
        <path d="M94 112 q6 4 12 0" stroke="#1e1c17" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      ) : mood === "relax" ? (
        <path d="M94 110 q6 6 12 0" stroke="#1e1c17" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M94 110 q6 5 12 0" stroke="#1e1c17" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      )}

      {/* Arms / props by mood */}
      {mood === "wave" && (
        <g>
          <path d="M150 140 Q176 120 176 96" stroke="#c4622d" strokeWidth="14" strokeLinecap="round" />
          <circle cx="176" cy="92" r="9" fill="#c4622d" />
          {/* motion lines */}
          <path d="M186 80 q8 -2 10 -8" stroke="#c4622d" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
          <path d="M188 96 q8 2 12 -2" stroke="#c4622d" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
        </g>
      )}
      {mood === "cheer" && (
        <g>
          <path d="M62 140 Q40 110 44 80" stroke="#c4622d" strokeWidth="13" strokeLinecap="round" />
          <circle cx="44" cy="76" r="9" fill="#c4622d" />
          <path d="M138 140 Q160 110 156 80" stroke="#c4622d" strokeWidth="13" strokeLinecap="round" />
          <circle cx="156" cy="76" r="9" fill="#c4622d" />
        </g>
      )}
      {mood === "point" && (
        <g>
          <path d="M138 138 Q168 130 180 120" stroke="#c4622d" strokeWidth="13" strokeLinecap="round" />
          <circle cx="184" cy="118" r="8" fill="#c4622d" />
          <path d="M186 110 L196 116 L186 124" stroke="#c4622d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      )}
      {mood === "think" && (
        <g>
          <path d="M138 138 Q160 128 164 108" stroke="#c4622d" strokeWidth="13" strokeLinecap="round" />
          <circle cx="164" cy="104" r="9" fill="#c4622d" />
          {/* thought bubble */}
          <circle cx="178" cy="70" r="10" fill="#f5f0e8" stroke="#c4622d" strokeWidth="2" />
          <circle cx="166" cy="86" r="4" fill="#f5f0e8" stroke="#c4622d" strokeWidth="2" />
          <text x="178" y="75" textAnchor="middle" fontSize="13" fill="#c4622d" fontFamily="ui-serif, Georgia, serif">?</text>
        </g>
      )}
      {mood === "read" && (
        <g>
          {/* book in front of body */}
          <rect x="64" y="150" width="72" height="40" rx="4" fill="#01696f" />
          <path d="M100 150 v40" stroke="#f5f0e8" strokeWidth="2" />
          <path d="M70 160 h26 M70 168 h26 M104 160 h26 M104 168 h26" stroke="#f5f0e8" strokeWidth="2" opacity="0.6" />
          {/* arms holding book */}
          <path d="M72 146 Q70 152 76 158" stroke="#c4622d" strokeWidth="11" strokeLinecap="round" />
          <path d="M128 146 Q130 152 124 158" stroke="#c4622d" strokeWidth="11" strokeLinecap="round" />
        </g>
      )}
      {mood === "relax" && (
        <g>
          {/* a little tea cup */}
          <rect x="138" y="148" width="22" height="16" rx="3" fill="#01696f" />
          <path d="M160 150 q8 0 8 8 q0 6 -8 6" stroke="#01696f" strokeWidth="3" fill="none" />
          <path d="M144 142 q3 -6 0 -10 M150 142 q3 -6 0 -10" stroke="#c4622d" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        </g>
      )}
    </svg>
  );
}