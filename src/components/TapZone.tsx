"use client";

import { CircularRing } from "./CircularRing";

type TapZoneProps = {
  count: number;
  target: number;
  onIncrement: () => void;
};

export function TapZone({ count, target, onIncrement }: TapZoneProps) {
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
      className="flex-1 flex flex-col items-center justify-center w-full cursor-pointer select-none py-4"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Tap to count. ${count} of ${target}`}
    >
      <CircularRing count={count} target={target}>
        <span className="text-5xl font-bold tabular-nums text-foreground">
          {count}
        </span>
        <span className="text-sm text-muted-foreground mt-1">/ {target}</span>
      </CircularRing>
    </div>
  );
}
