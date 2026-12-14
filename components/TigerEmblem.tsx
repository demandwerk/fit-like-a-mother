/**
 * Original American-traditional style tiger head. Drawn as the right half and
 * mirrored, so it stays perfectly symmetrical. `variant="ink"` is single-colour
 * (uses currentColor), `variant="color"` is the flash-sheet palette.
 */
type Props = { className?: string; variant?: "color" | "ink"; title?: string };

const HEAD =
  "M100 30 C116 28 130 30 140 36 L148 18 C160 12 174 22 170 42 C180 56 184 72 182 88 L196 96 L182 106 L194 120 L176 126 L184 142 L162 146 C152 164 130 178 100 182";
const EAR = "M150 26 C160 22 166 30 162 40 L150 36 Z";
const STRIPES = [
  "M100 38 L108 54 L100 66 Z",
  "M118 33 C126 44 124 56 112 66 C116 54 116 44 112 34 Z",
  "M138 40 C144 50 140 58 130 64 C134 56 134 48 132 42 Z",
  "M181 70 C166 70 158 76 150 72 C158 66 168 62 179 60 Z",
  "M184 92 L160 96 L182 102 Z",
  "M174 120 L152 116 L166 132 Z",
  "M158 142 L142 136 L150 152 Z",
  "M172 50 C164 52 160 56 156 54 C160 48 166 46 170 44 Z",
];
const BROW = "M106 80 C120 66 144 60 164 66 C148 66 128 72 110 86 Z";
const EYE = "M112 90 C122 78 142 74 156 78 C148 92 126 98 112 90 Z";
const MUZZLE =
  "M100 112 C110 120 122 118 130 114 C144 114 150 130 138 138 C128 144 112 142 100 140";
const NOSE = "M100 100 L112 100 C118 100 118 108 112 112 L100 120";
const MOUTH = "M100 138 C112 140 124 142 132 146 C128 160 116 172 100 174";
const FANG_TOP = "M118 141 L127 143 L121 158 Z";
const FANG_BOT = "M110 172 L116 158 L121 168 Z";
const WHISKERS = ["M140 126 L196 116", "M141 132 L198 134", "M138 138 L190 150"];

export default function TigerEmblem({ className, variant = "color", title = "Tiger" }: Props) {
  const ink = variant === "ink" ? "currentColor" : "var(--ink)";
  const c = (color: string) => (variant === "ink" ? "none" : color);
  const half = (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`${HEAD} L100 30 Z`} fill={c("var(--gold)")} />
      <path d={`${MUZZLE} Z`} fill={c("var(--cream)")} />
      <path d={`${MOUTH} Z`} fill={variant === "ink" ? "currentColor" : "var(--red)"} />
      <path d={MOUTH} fill="none" stroke={ink} strokeWidth={4} />
      <path d={EAR} fill={variant === "ink" ? "currentColor" : "var(--red)"} stroke={ink} strokeWidth={3} />
      {STRIPES.map((d) => (
        <path key={d} d={d} fill={ink} />
      ))}
      <path d={BROW} fill={ink} />
      <path d={EYE} fill={c("var(--cream)")} stroke={ink} strokeWidth={4} />
      <circle cx={134} cy={85} r={6.5} fill={c("var(--teal)")} stroke={ink} strokeWidth={3} />
      <circle cx={134} cy={85} r={2.5} fill={ink} />
      <path d={`${NOSE} Z`} fill={ink} />
      <path d={MUZZLE} fill="none" stroke={ink} strokeWidth={4} />
      <circle cx={118} cy={126} r={2} fill={ink} />
      <circle cx={126} cy={122} r={2} fill={ink} />
      <circle cx={127} cy={131} r={2} fill={ink} />
      <path d={FANG_TOP} fill={variant === "ink" ? "var(--fang, #fff)" : "var(--cream)"} stroke={ink} strokeWidth={2.5} />
      <path d={FANG_BOT} fill={variant === "ink" ? "var(--fang, #fff)" : "var(--cream)"} stroke={ink} strokeWidth={2.5} />
      {WHISKERS.map((d) => (
        <path key={d} d={d} fill="none" stroke={ink} strokeWidth={2} />
      ))}
      <path d={HEAD} fill="none" stroke={ink} strokeWidth={6} />
    </g>
  );
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={title}>
      {half}
      <g transform="translate(200 0) scale(-1 1)">{half}</g>
    </svg>
  );
}
