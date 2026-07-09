export type Difficulty = "easy" | "medium" | "hard";

export type WordEntry = {
  word: string;
  clues: string[];
  category: string;
  difficulty: Difficulty;
};

export type WordBankEntry = WordEntry & {
  startLetter: string;
  endLetter: string;
};

export type Level = {
  id: string;
  title: string;
  words: WordEntry[];
};

export type BoardCell = {
  id: string;
  letter: string;
  visible: boolean;
};
