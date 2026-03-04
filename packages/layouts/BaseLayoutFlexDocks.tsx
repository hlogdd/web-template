import Header from "../components/Header";

export default function BaseLayoutFlexDocks({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col ">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-64 p-3">Explorer</aside>
        <main className="flex-1 overflow-auto p-4">{children}</main>
        <aside className="w-72 p-3">Properties</aside>
      </div>
    </div>
  );
}
