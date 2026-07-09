import type { BoardCell } from "@/types/game";

type LetterBoardProps = {
  cells: BoardCell[];
  columns: number;
};

const columnClasses: Record<number, string> = {
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
  7: "grid-cols-7",
  8: "grid-cols-8",
  9: "grid-cols-9",
  10: "grid-cols-10",
  11: "grid-cols-11",
  12: "grid-cols-12"
};

export function LetterBoard({ cells, columns }: LetterBoardProps) {
  return (
    <section aria-label="Puzzle board" className="w-full">
      <div className={`grid w-fit ${columnClasses[columns] ?? "grid-cols-3"} gap-1.5 sm:gap-2`}>
        {cells.map((cell) => (
          <div
            key={cell.id}
            className={`h-8 w-8 rounded-md border text-center text-base font-black leading-none shadow-sm transition sm:h-9 sm:w-9 sm:text-xl ${
              cell.visible
                ? "border-teal-500 bg-teal-500 text-white"
                : "border-slate-300 bg-white text-transparent"
            }`}
          >
            <span className="flex h-full items-center justify-center">
              {cell.visible ? cell.letter : ""}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
