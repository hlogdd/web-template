import Header from "../components/Header";

export default function BaseLayoutFlexDocks({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden bg-linear-to-b from-muted/15 via-background to-background">
        {children}
      </main>
    </div>
  );
}
