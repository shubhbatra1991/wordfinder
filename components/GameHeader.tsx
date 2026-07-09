type GameHeaderProps = {
  levelTitle: string;
  currentQuestion: number;
  totalQuestions: number;
  score: number;
  mistakes: number;
};

export function GameHeader({
  levelTitle,
  currentQuestion,
  totalQuestions,
  score,
  mistakes
}: GameHeaderProps) {
  return (
    <header className="space-y-4">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
          ClueChain
        </p>
        <h1 className="mt-1 text-3xl font-black text-slate-950">{levelTitle}</h1>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg border border-slate-200 bg-white/80 p-3 shadow-sm">
          <p className="text-xs font-bold uppercase text-slate-500">Progress</p>
          <p className="mt-1 text-sm font-black text-slate-900">
            {currentQuestion} of {totalQuestions}
          </p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white/80 p-3 shadow-sm">
          <p className="text-xs font-bold uppercase text-slate-500">Score</p>
          <p className="mt-1 text-sm font-black text-slate-900">{score}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white/80 p-3 shadow-sm">
          <p className="text-xs font-bold uppercase text-slate-500">Mistakes</p>
          <p className="mt-1 text-sm font-black text-slate-900">{mistakes}</p>
        </div>
      </div>
    </header>
  );
}
