import type { BoardCell, WordEntry } from "@/types/game";

export function buildBoardFromWords(words: WordEntry[]): string[] {
  return words.reduce<string[]>((board, entry, index) => {
    const letters = entry.word.toUpperCase().split("");
    return index === 0 ? letters : [...board, ...letters.slice(1)];
  }, []);
}

export function getExpectedBoard(words: WordEntry[]): string {
  return buildBoardFromWords(words).join("");
}

export function getBoardColumnCount(words: WordEntry[]): number {
  return Math.min(
    12,
    Math.max(3, ...words.map((word) => word.word.length))
  );
}

export function getCurrentVisibleBoard(
  words: WordEntry[],
  solvedCount: number
): BoardCell[] {
  const rowsToShow = Math.max(3, Math.min(words.length, solvedCount + 1));

  return words.slice(0, rowsToShow).flatMap((word, wordIndex) =>
    word.word
      .toUpperCase()
      .split("")
      .map((letter, letterIndex) => ({
        id: `${wordIndex}-${letterIndex}-${letter}`,
        letter,
        visible: wordIndex < solvedCount
      }))
  );
}

export function validateAnswer(input: string, expectedAnswer: string): boolean {
  return input.trim().toUpperCase() === expectedAnswer.toUpperCase();
}

export function getRequiredStartingLetter(
  words: WordEntry[],
  currentIndex: number
): string | null {
  if (currentIndex <= 0) {
    return null;
  }

  return words[currentIndex - 1]?.word.at(-1)?.toUpperCase() ?? null;
}

export function calculateScore(
  correctAnswers: number,
  mistakes: number,
  hintsUsed: number
): number {
  return Math.max(0, correctAnswers * 100 - mistakes * 15 - hintsUsed * 10);
}

export function calculateStarRating(mistakes: number): number {
  return Math.max(0, Math.round((5 - mistakes * 0.1) * 100) / 100);
}
