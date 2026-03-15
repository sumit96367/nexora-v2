"use client";

export default function Timer({ timeLeft, totalTime }) {
  const progress =
    typeof totalTime === "number" && totalTime > 0
      ? (timeLeft / totalTime) * 100
      : 0;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-20 h-20">
        <svg className="w-full h-full -rotate-90">
          <circle
            className="text-gray-200"
            strokeWidth="6"
            stroke="currentColor"
            fill="transparent"
            r="30"
            cx="40"
            cy="40"
          />
          <circle
            className="text-emerald-500 transition-all duration-300 ease-linear"
            strokeWidth="6"
            strokeDasharray={2 * Math.PI * 30}
            strokeDashoffset={
              2 * Math.PI * 30 * (1 - Math.min(Math.max(progress, 0), 100) / 100)
            }
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="30"
            cx="40"
            cy="40"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-semibold text-gray-800">
            {timeLeft}s
          </span>
        </div>
      </div>
      <p className="text-xs text-gray-500 uppercase tracking-wide">
        Time Remaining
      </p>
    </div>
  );
}

