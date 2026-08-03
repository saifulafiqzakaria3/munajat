"use client";

type CircularRingProps = {
  count: number;
  target: number;
  children?: React.ReactNode;
};

export function CircularRing({ count, target, children }: CircularRingProps) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(count / target, 1);
  const offset = circumference * (1 - progress);
  const isComplete = count >= target;

  return (
    <div className="relative w-[75%] aspect-square">
      <svg
        className="w-full h-full -rotate-90"
        viewBox="0 0 100 100"
        aria-hidden="true"
      >
        {/* track */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="#1e2a3a"
          strokeWidth="8"
        />
        {/* progress arc */}
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={isComplete ? "var(--success)" : "var(--gold)"}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.3s ease, stroke 0.3s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {children}
      </div>
    </div>
  );
}
