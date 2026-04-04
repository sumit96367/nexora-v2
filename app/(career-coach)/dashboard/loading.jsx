export default function DashboardLoading() {
  return (
    <div className="space-y-6 px-4 sm:px-6 lg:px-8 animate-pulse">
      <div className="h-8 w-56 rounded bg-zinc-800" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="h-32 rounded-xl bg-zinc-800" />
        <div className="h-32 rounded-xl bg-zinc-800" />
        <div className="h-32 rounded-xl bg-zinc-800" />
      </div>
      <div className="h-64 rounded-xl bg-zinc-800" />
    </div>
  );
}
