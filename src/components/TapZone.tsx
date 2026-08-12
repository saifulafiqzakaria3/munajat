"use client";

import { BeadStrand } from "./BeadStrand";

type TapZoneProps = {
  count: number;
  target: number;
  onIncrement: () => void;
};

export function TapZone({ count, target, onIncrement }: TapZoneProps) {
  const isComplete = count >= target;

  function handleClick(e: React.MouseEvent) {
    if ((e.target as HTMLElement).closest("button, a")) return;
    onIncrement();
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      onIncrement();
    }
  }

  return (
    <div
      className="flex flex-col items-center justify-center w-full cursor-pointer select-none pt-6 pb-2 outline-none focus-visible:[&_svg]:opacity-90"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Tap to count. ${count} of ${target}`}
    >
      <BeadStrand count={count} target={target}>
        <span
          className="text-6xl font-light tabular-nums leading-none transition-colors duration-300"
          style={{ color: isComplete ? "var(--gold-bright)" : "var(--foreground)" }}
        >
          {count}
        </span>
        <span className="text-sm tracking-widest text-muted-foreground mt-2 tabular-nums">
          of {target}
        </span>
      </BeadStrand>
    </div>
  );
}
