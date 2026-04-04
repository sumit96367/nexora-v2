export default function CoverLetterLoading() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 animate-pulse space-y-6">
      <div className="flex justify-between items-center">
        <div className="h-8 w-52 rounded bg-zinc-800" />
        <div className="h-11 w-36 rounded-xl bg-zinc-800" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="h-44 rounded-xl bg-zinc-800" />
        <div className="h-44 rounded-xl bg-zinc-800" />
        <div className="h-44 rounded-xl bg-zinc-800" />
      </div>
    </div>
  );
}
