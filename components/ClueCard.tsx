import type { WordEntry } from "@/types/game";

type ClueCardProps = {
  word: WordEntry;
  questionNumber: number;
  totalQuestions: number;
  requiredStartingLetter: string | null;
  revealedClueCount: number;
};

export function ClueCard({
  word,
  questionNumber,
  totalQuestions,
  requiredStartingLetter,
  revealedClueCount
}: ClueCardProps) {
  const visibleClues = word.clues.slice(0, revealedClueCount);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-slate-500">
            Question {questionNumber} of {totalQuestions}
          </p>
          <h2 className="mt-1 text-xl font-black text-slate-950">
            Guess the word
          </h2>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-black uppercase text-amber-800">
          {word.difficulty}
        </span>
      </div>

      {requiredStartingLetter ? (
        <p className="mb-4 rounded-md bg-teal-50 px-3 py-2 text-sm font-bold text-teal-800">
          Starts with {requiredStartingLetter}
        </p>
      ) : null}

      {visibleClues.length > 0 ? (
        <ul className="space-y-3">
          {visibleClues.map((clue) => (
          <li key={clue} className="flex gap-3 text-base font-semibold text-slate-700">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-500" />
            <span>{clue}</span>
          </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
