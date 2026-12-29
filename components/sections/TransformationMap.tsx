import { hero } from "@/content/hero";
import { PaperPlane } from "@/components/ui/PaperPlane";

// Each profile is a chain of four cubic curves. Interpolating the control points
// makes the contours converge at ridges and fan out through the valleys.
const profiles = [
  [-20,440, 85,446, 127,310, 220,310, 325,310, 345,400, 455,350, 568,299, 622,133, 731,133, 815,133, 859,264, 960,243],
  [-20,490, 152,470, 208,420, 321,402, 449,382, 553,260, 635,262, 732,264, 782,356, 854,356, 907,356, 934,345, 960,332],
  [-20,440, 74,434, 165,408, 270,355, 355,312, 386,215, 465,215, 562,215, 623,403, 769,387, 853,378, 900,316, 960,304],
  [-20,502, 108,462, 185,494, 271,502, 412,515, 498,370, 609,370, 726,370, 740,452, 852,452, 901,452, 928,411, 960,406],
  [-20,428, 111,445, 167,390, 264,390, 369,390, 420,475, 541,438, 661,402, 762,199, 865,199, 913,199, 933,229, 960,233],
  [-20,484, 94,434, 157,529, 296,558, 440,588, 479,526, 617,526, 736,526, 753,578, 842,578, 897,578, 915,542, 960,535],
];

function path(points: number[]) {
  return `M${points[0]} ${points[1]}C${points.slice(2).join(" ")}`;
}

function Surface({ start, count }: { start: number; count: number }) {
  const top = profiles[start];
  const base = profiles[start + 1];
  return (
    <g className={`surface surface-${start}`}>
      <path d={`${path(top)}V645H-20Z`} fill="url(#wash)" />
      <g fill="none" stroke="url(#ink)" strokeWidth="1.05">
        {Array.from({ length: count }, (_, line) => {
          const t = (line / count) ** 1.28;
          const points = top.map((value, i) => Math.round(value + (base[i] - value) * t));
          return <path key={line} d={path(points)} opacity={1 - 0.78 * t} />;
        })}
      </g>
    </g>
  );
}

const nodes = [[220, 310], [465, 215], [731, 133]];

export function TransformationMap() {
  return (
    <svg className="map" viewBox="0 0 920 650" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ink">
          <stop stopColor="var(--wave)" stopOpacity="0" />
          <stop offset=".25" stopColor="var(--wave)" />
          <stop offset=".58" stopColor="var(--depth)" />
          <stop offset=".87" stopColor="var(--wave)" />
          <stop offset="1" stopColor="var(--depth)" />
        </linearGradient>
        <linearGradient id="wash" x2="0" y2="1">
          <stop stopColor="var(--wave)" stopOpacity=".22" />
          <stop offset=".58" stopColor="var(--background)" stopOpacity=".82" />
          <stop offset="1" stopColor="var(--background)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="fade">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".21" stopColor="white" />
        </linearGradient>
        <mask id="edge"><rect width="100%" height="100%" fill="url(#fade)" /></mask>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="var(--muted)" opacity=".28" />
        </pattern>
        <radialGradient id="halo">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="haze"><ellipse cx="565" cy="295" rx="495" ry="330" fill="url(#halo)" /></mask>
      </defs>
      <rect width="920" height="650" fill="url(#grid)" mask="url(#haze)" />
      <g className="flight">
        <path className="trail" d="M50 141C125 57 265 184 273 94C277 42 177 95 256 126Q305 145 376 84"
          fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" />
        <g transform="translate(350 28)">
          <g className="plane"><PaperPlane /></g>
        </g>
        <path fill="var(--paper-gold)" d="M505 72q2 15 14 16-12 2-14 16-2-14-14-16 12-1 14-16M144 48q1 12 10 13-9 1-10 13-1-12-10-13 9-1 10-13" />
        <path fill="var(--accent)" d="M529 59q1 8 7 9-6 1-7 9-1-8-7-9 6-1 7-9" />
      </g>
      <g mask="url(#edge)">
        <Surface start={0} count={43} />
        <Surface start={2} count={54} />
        <Surface start={4} count={56} />
      </g>
      {nodes.map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 -70V0" stroke="var(--accent)" strokeDasharray="3 4" />
          <circle className="pin" style={{ animationDelay: `${i * 0.85}s` }} r="15" fill="var(--wave)" opacity=".15" />
          <circle r="7" fill="var(--accent)" stroke="var(--background)" strokeWidth="3" />
          <text textAnchor="middle" y="-88" fill="var(--foreground)">{hero.map[i]}</text>
        </g>
      ))}
    </svg>
  );
}
