import Link from "next/link";

type GameCompleteProps = {
  score: number;
  mistakes: number;
  starRating: number;
  onRestart: () => void;
  onNextLevel: () => void;
};

export function GameComplete({
  score,
  mistakes,
  starRating,
  onRestart,
  onNextLevel
}: GameCompleteProps) {
  const starFillPercentage = Math.max(0, Math.min(100, (starRating / 5) * 100));

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-5 py-8">
      <section className="rounded-lg border border-slate-200 bg-white p-6 text-center shadow-soft">
        <p className="text-sm font-black uppercase tracking-wide text-teal-700">
          Level Complete
        </p>
        <div className="mt-4 flex flex-col items-center gap-1">
          <div
            className="relative inline-block text-3xl leading-none"
            aria-label={`${starRating.toFixed(2)} out of 5 stars`}
          >
            <div className="text-slate-200">★★★★★</div>
            <div
              className="absolute inset-0 overflow-hidden whitespace-nowrap text-amber-400"
              style={{ width: `${starFillPercentage}%` }}
            >
              ★★★★★
            </div>
          </div>
          <p className="text-sm font-black text-slate-600">
            {starRating.toFixed(2)} / 5
          </p>
        </div>
        <h1 className="mt-3 text-4xl font-black text-slate-950">Well done.</h1>
        <p className="mt-2 text-base font-bold text-slate-600">
          Let&apos;s proceed to the next level.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs font-bold uppercase text-slate-500">Score</p>
            <p className="mt-1 text-2xl font-black text-slate-950">{score}</p>
          </div>
          <div className="rounded-lg border border-slate-200 p-4">
            <p className="text-xs font-bold uppercase text-slate-500">Mistakes</p>
            <p className="mt-1 text-2xl font-black text-slate-950">{mistakes}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-3">
          <button
            type="button"
            onClick={onNextLevel}
            className="h-14 rounded-lg bg-teal-500 px-5 text-base font-black text-white shadow-lg shadow-teal-500/25 transition active:scale-[0.98]"
          >
            Next Level
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="h-14 rounded-lg bg-slate-950 px-5 text-base font-black text-white shadow-lg shadow-slate-900/20 transition active:scale-[0.98]"
          >
            Restart
          </button>
          <Link
            href="/"
            className="flex h-14 items-center justify-center rounded-lg border-2 border-slate-300 bg-white px-5 text-base font-black text-slate-900 transition active:scale-[0.98]"
          >
            Back to home
          </Link>
        </div>
      </section>
    </main>
  );
}
