export default function InterviewLoading() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 animate-pulse space-y-6 pt-24">
      <div className="h-10 w-64 rounded bg-zinc-800 mx-auto" />
      <div className="h-6 w-96 max-w-full rounded bg-zinc-800 mx-auto" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="h-40 rounded-xl bg-zinc-800" />
        <div className="h-40 rounded-xl bg-zinc-800" />
        <div className="h-40 rounded-xl bg-zinc-800" />
      </div>
    </div>
  );
}
