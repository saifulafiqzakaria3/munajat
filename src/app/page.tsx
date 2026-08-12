import { DhikrTabs } from "@/components/DhikrTabs";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center w-full sm:justify-center sm:py-8">
      <div className="w-full max-w-107.5 mx-auto flex flex-col flex-1 px-4 sm:flex-none sm:min-h-195 sm:rounded-[2.25rem] sm:border sm:border-border sm:bg-[#0A0604]/60 sm:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
        <header className="pt-[calc(env(safe-area-inset-top)+1.25rem)] pb-4 text-center">
          <h1
            className="font-arabic text-4xl leading-none"
            style={{ color: "var(--gold)" }}
            lang="ar"
            dir="rtl"
          >
            مُنَاجَاة
          </h1>
          <p className="mt-2 text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
            Munajat
          </p>
        </header>
        <DhikrTabs />
        <div className="pb-[env(safe-area-inset-bottom)]" />
      </div>
    </main>
  );
}
