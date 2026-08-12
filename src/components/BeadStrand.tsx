"use client";

type BeadStrandProps = {
  count: number;
  target: number;
  children?: React.ReactNode;
};

const CENTER = 50;
const RING_RADIUS = 41;

export function BeadStrand({ count, target, children }: BeadStrandProps) {
  const isComplete = count >= target;
  // bead size scales down as the strand grows, so 34 beads never crowd
  const beadRadius = Math.max(1.9, Math.min(3.4, 150 / target / 1.4));
  const currentIndex = count - 1;

  const beads = Array.from({ length: target }, (_, i) => {
    const angle = (-90 + (360 / target) * i) * (Math.PI / 180);
    const cx = CENTER + RING_RADIUS * Math.cos(angle);
    const cy = CENTER + RING_RADIUS * Math.sin(angle);
    const lit = i < count;
    const isCurrent = i === currentIndex;
    return { cx, cy, lit, isCurrent, key: i };
  });

  return (
    <div className="relative w-[78%] aspect-square">
      <svg className="w-full h-full" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <radialGradient id="litBead" cx="38%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#FBE39B" />
            <stop offset="45%" stopColor="#E7B84E" />
            <stop offset="100%" stopColor="#A9791A" />
          </radialGradient>
          <filter id="beadGlow" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* cord */}
        <circle
          cx={CENTER}
          cy={CENTER}
          r={RING_RADIUS}
          fill="none"
          stroke="var(--cord)"
          strokeWidth="0.6"
        />

        {/* completion bloom */}
        {isComplete && (
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RING_RADIUS}
            fill="none"
            stroke="var(--gold-bright)"
            strokeWidth="1.4"
            filter="url(#beadGlow)"
            style={{
              transformOrigin: "center",
              animation: "strand-bloom 1.1s ease-out forwards",
            }}
          />
        )}

        {beads.map((b) => {
          if (!b.lit) {
            return (
              <circle
                key={b.key}
                cx={b.cx}
                cy={b.cy}
                r={beadRadius}
                fill="var(--bead-unlit)"
                stroke="rgba(199,168,76,0.12)"
                strokeWidth="0.3"
              />
            );
          }
          return (
            <g key={b.key} filter={b.isCurrent ? "url(#beadGlow)" : undefined}>
              <circle
                cx={b.cx}
                cy={b.cy}
                r={b.isCurrent ? beadRadius * 1.15 : beadRadius}
                fill="url(#litBead)"
                style={
                  b.isCurrent
                    ? {
                        transformOrigin: `${b.cx}px ${b.cy}px`,
                        animation: "bead-light 0.32s ease-out",
                      }
                    : undefined
                }
              />
            </g>
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {children}
      </div>
    </div>
  );
}
