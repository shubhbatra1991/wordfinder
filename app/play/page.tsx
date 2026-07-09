"use client";

import { useMemo, useState } from "react";
import { AnswerInput } from "@/components/AnswerInput";
import { ClueCard } from "@/components/ClueCard";
import { GameComplete } from "@/components/GameComplete";
import { GameHeader } from "@/components/GameHeader";
import { LetterBoard } from "@/components/LetterBoard";
import { levels } from "@/data/levels";
import {
  calculateScore,
  calculateStarRating,
  getBoardColumnCount,
  getCurrentVisibleBoard,
  getRequiredStartingLetter,
  validateAnswer
} from "@/lib/puzzleEngine";

const level = levels[0];

export default function PlayPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [answer, setAnswer] = useState("");
  const [mistakes, setMistakes] = useState(0);
  const [clueRevealCounts, setClueRevealCounts] = useState<number[]>(
    level.words.map(() => 0)
  );
  const [error, setError] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  const currentWord = level.words[currentIndex];
  const requiredStartingLetter = getRequiredStartingLetter(level.words, currentIndex);
  const cluesUsed = clueRevealCounts.reduce((total, count) => total + count, 0);
  const score = calculateScore(solvedCount, mistakes, cluesUsed);
  const starRating = calculateStarRating(mistakes);
  const boardColumns = getBoardColumnCount(level.words);
  const board = useMemo(
    () => getCurrentVisibleBoard(level.words, solvedCount),
    [solvedCount]
  );
  const currentClueCount = clueRevealCounts[currentIndex] ?? 0;
  const canRevealClue = currentClueCount < currentWord.clues.length;
  const clueButtonText = canRevealClue
    ? `Clue ${currentClueCount + 1}`
    : "Clues";

  function restartGame() {
    setCurrentIndex(0);
    setSolvedCount(0);
    setAnswer("");
    setMistakes(0);
    setClueRevealCounts(level.words.map(() => 0));
    setError(null);
    setIsComplete(false);
  }

  function submitAnswer() {
    const cleanedAnswer = answer.trim().toUpperCase();

    if (!cleanedAnswer) {
      setError("Type your guess first.");
      return;
    }

    if (requiredStartingLetter && !cleanedAnswer.startsWith(requiredStartingLetter)) {
      setMistakes((count) => count + 1);
      setError(`This word must start with ${requiredStartingLetter}.`);
      return;
    }

    if (!validateAnswer(cleanedAnswer, currentWord.word)) {
      setMistakes((count) => count + 1);
      setError("Close, but not quite. Try another clue.");
      return;
    }

    const nextSolvedCount = solvedCount + 1;
    setSolvedCount(nextSolvedCount);
    setAnswer("");
    setError(null);

    if (nextSolvedCount === level.words.length) {
      setIsComplete(true);
      return;
    }

    setCurrentIndex((index) => index + 1);
  }

  function revealClue() {
    setClueRevealCounts((counts) => {
      if ((counts[currentIndex] ?? 0) >= currentWord.clues.length) {
        return counts;
      }

      return counts.map((count, index) =>
        index === currentIndex ? count + 1 : count
      );
    });
  }

  if (isComplete) {
    return (
      <GameComplete
        score={score}
        mistakes={mistakes}
        starRating={starRating}
        onRestart={restartGame}
        onNextLevel={restartGame}
      />
    );
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-5 py-6">
      <div className="flex flex-1 flex-col gap-6">
        <GameHeader
          levelTitle={level.title}
          currentQuestion={currentIndex + 1}
          totalQuestions={level.words.length}
          score={score}
          mistakes={mistakes}
        />

        <LetterBoard cells={board} columns={boardColumns} />

        <ClueCard
          word={currentWord}
          questionNumber={currentIndex + 1}
          totalQuestions={level.words.length}
          requiredStartingLetter={requiredStartingLetter}
          revealedClueCount={currentClueCount}
        />

        <AnswerInput
          value={answer}
          error={error}
          onChange={(value) => {
            setAnswer(value);
            setError(null);
          }}
          onSubmit={submitAnswer}
          onClue={revealClue}
          clueButtonText={clueButtonText}
          canRevealClue={canRevealClue}
        />
      </div>
    </main>
  );
}
