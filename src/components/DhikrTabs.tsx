"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { dhikrList, type Dhikr } from "@/lib/data/dhikr";
import { useCounter } from "@/lib/hooks/useCounter";
import { TapZone } from "./TapZone";

function DhikrPanel({ dhikr }: { dhikr: Dhikr }) {
  const { count, increment, reset, isComplete } = useCounter(dhikr.id, dhikr.target);
  const remaining = dhikr.target - count;

  return (
    <div className="flex flex-col flex-1 h-full">
      {/* Arabic text + meta */}
      <div className="text-center pt-6 pb-2 px-4">
        <p
          className="font-arabic text-4xl leading-relaxed"
          dir="rtl"
          lang="ar"
        >
          {dhikr.arabic}
        </p>
        <p className="text-lg font-medium text-foreground mt-3">
          {dhikr.transliteration}
        </p>
        <p className="text-sm text-muted-foreground mt-1">{dhikr.translation}</p>
        <span className="text-xs text-muted-foreground/50 mt-2 inline-block">
          {dhikr.source}
        </span>
      </div>

      {/* Tap zone */}
      <TapZone count={count} target={dhikr.target} onIncrement={increment} />

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-4">
        {isComplete ? (
          <span className="text-sm font-medium" style={{ color: "var(--success)" }}>
            Alhamdulillah ✓
          </span>
        ) : (
          <span className="text-sm text-muted-foreground">
            {remaining} remaining
          </span>
        )}
        <button
          onClick={reset}
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export function DhikrTabs() {
  return (
    <Tabs defaultValue="subhanallah" className="flex-1 flex flex-col">
      <TabsList
        className="w-full rounded-none border-b border-border bg-transparent h-auto p-0"
      >
        {dhikrList.map((d) => (
          <TabsTrigger
            key={d.id}
            value={d.id}
            className="flex-1 rounded-none border-b-2 border-transparent py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-active:border-[var(--gold)] data-active:text-[var(--gold)] data-active:bg-transparent"
          >
            {d.transliteration}
          </TabsTrigger>
        ))}
      </TabsList>
      {dhikrList.map((d) => (
        <TabsContent key={d.id} value={d.id} className="flex-1 flex flex-col mt-0">
          <DhikrPanel dhikr={d} />
        </TabsContent>
      ))}
    </Tabs>
  );
}
