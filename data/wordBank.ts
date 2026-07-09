import type { WordBankEntry } from "@/types/game";

export const wordBank: WordBankEntry[] = [
  {
    word: "CAT",
    clues: ["A common pet", "It says meow", "It often chases mice"],
    category: "Animals",
    difficulty: "easy",
    startLetter: "C",
    endLetter: "T"
  },
  {
    word: "TOM",
    clues: ["A common boy name", "Short for Thomas", "A famous cartoon cat name"],
    category: "Names",
    difficulty: "easy",
    startLetter: "T",
    endLetter: "M"
  },
  {
    word: "MAP",
    clues: ["It shows places", "It helps with directions", "Travellers use it"],
    category: "Objects",
    difficulty: "easy",
    startLetter: "M",
    endLetter: "P"
  },
  {
    word: "PEN",
    clues: ["Used for writing", "Contains ink", "Common school item"],
    category: "Objects",
    difficulty: "easy",
    startLetter: "P",
    endLetter: "N"
  },
  {
    word: "NET",
    clues: ["Used to catch fish", "Has holes", "Used in tennis or football"],
    category: "Objects",
    difficulty: "easy",
    startLetter: "N",
    endLetter: "T"
  }
];
