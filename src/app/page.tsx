import { DhikrTabs } from "@/components/DhikrTabs";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center w-full">
      <div className="w-full max-w-107.5 mx-auto flex flex-col flex-1">
        <header className="py-5 text-center border-b border-border">
          <h1
            className="font-arabic text-3xl"
            style={{ color: "var(--gold)" }}
            lang="ar"
          >
            منـاجـات
          </h1>
        </header>
        <DhikrTabs />
      </div>
    </main>
  );
}
