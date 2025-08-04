"use client";

import HeaderComponent from "@/components/header-component";
import { useEffect, useState } from "react";

const cards = ["🐶", "🐱", "🐰", "🦊", "🐻", "🐼", "🐸", "🐵"];

export default function MemoryGame() {
  const [board, setBoard] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    const shuffled = [...cards, ...cards].sort(() => Math.random() - 0.5);
    setBoard(shuffled);
    setFlipped([]);
    setMatched([]);
    setDisabled(false);
  };

  const handleFlip = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;

    setFlipped((prev) => [...prev, index]);

    if (flipped.length === 1) {
      setDisabled(true);
      setTimeout(() => checkMatch(flipped[0], index), 800);
    }
  };

  const checkMatch = (first: number, second: number) => {
    if (board[first] === board[second]) {
      setMatched((prev) => [...prev, first, second]);
    }
    setFlipped([]);
    setDisabled(false);
  };

  return (
    <>
    <HeaderComponent/>
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Memory Game</h1>
      <div className="grid grid-cols-4 gap-4">
        {board.map((emoji, index) => (
          <div
            key={index}
            className={`flex items-center justify-center w-20 h-20 text-3xl border rounded-lg shadow-md bg-white cursor-pointer ${
              flipped.includes(index) || matched.includes(index) ? "bg-blue-200" : ""
            }`}
            onClick={() => !disabled && handleFlip(index)}
          >
            {flipped.includes(index) || matched.includes(index) ? emoji : "❓"}
          </div>
        ))}
      </div>
      {matched.length === board.length && (
        <button
          onClick={resetGame}
          className="mt-6 px-6 py-2 bg-black text-white rounded-lg text-lg shadow-md hover:bg-gray-800"
        >
          Play Again
        </button>
      )}
    </div>
    </>
  );
}
