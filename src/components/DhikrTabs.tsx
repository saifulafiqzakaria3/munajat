"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { dhikrList, type Dhikr } from "@/lib/data/dhikr";
import { useCounter } from "@/lib/hooks/useCounter";
import { TapZone } from "./TapZone";

function DhikrPanel({ dhikr }: { dhikr: Dhikr }) {
  const { count, increment, reset, isComplete } = useCounter(
    dhikr.id,
    dhikr.target
  );
  const remaining = dhikr.target - count;

  return (
    <div className="flex flex-col flex-1 h-full">
      {/* Arabic word as architecture */}
      <div className="text-center pt-7 pb-1">
        <p
          className="font-arabic text-5xl leading-[1.5] text-foreground"
          dir="rtl"
          lang="ar"
        >
          {dhikr.arabic}
        </p>
        <p
          className="text-base font-medium tracking-wide mt-4"
          style={{ color: "var(--gold)" }}
        >
          {dhikr.transliteration}
        </p>
        <p className="text-sm text-muted-foreground mt-1">{dhikr.translation}</p>
      </div>

      {/* Bead strand */}
      <TapZone count={count} target={dhikr.target} onIncrement={increment} />

      {/* Status + source + reset */}
      <div className="mt-auto pb-2">
        <div className="flex items-center justify-between">
          {isComplete ? (
            <span
              className="text-sm font-medium tracking-wide"
              style={{ color: "var(--gold-bright)" }}
            >
              Dhikr complete &middot; {dhikr.target}&times;
            </span>
          ) : (
            <span className="text-sm text-muted-foreground tabular-nums">
              {remaining} remaining
            </span>
          )}
          <button
            onClick={reset}
            className="rounded-full border border-border px-4 py-1.5 text-xs tracking-wide text-muted-foreground transition-colors hover:text-foreground hover:border-gold/40 focus-visible:outline-2 focus-visible:outline-gold"
          >
            Reset
          </button>
        </div>
        <p className="mt-3 text-center text-[11px] tracking-widest uppercase text-muted-foreground">
          {dhikr.source}
        </p>
      </div>
    </div>
  );
}

export function DhikrTabs() {
  return (
    <Tabs defaultValue="subhanallah" className="flex-1 flex flex-col gap-0">
      <TabsList className="mx-auto mt-4 flex w-full max-w-full gap-1 rounded-full border border-border bg-card/60 p-1 h-auto backdrop-blur-sm">
        {dhikrList.map((d) => (
          <TabsTrigger
            key={d.id}
            value={d.id}
            className="flex-1 rounded-full border-transparent px-2 py-1.5 text-xs font-medium tracking-wide text-muted-foreground transition-colors hover:text-foreground data-active:bg-gold/15 data-active:text-gold-bright data-active:shadow-none"
          >
            {d.transliteration}
          </TabsTrigger>
        ))}
      </TabsList>
      {dhikrList.map((d) => (
        <TabsContent
          key={d.id}
          value={d.id}
          className="flex-1 flex flex-col mt-0"
        >
          <DhikrPanel dhikr={d} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
