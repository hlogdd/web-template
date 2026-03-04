export default function BaseLayoutAuthenticate({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 to-slate-700">
      <div className="w-full max-w-md p-8 rounded-xl shadow-lg">
        {children}
      </div>
    </div>
  );
}
