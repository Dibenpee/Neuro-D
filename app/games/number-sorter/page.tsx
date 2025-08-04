"use client";

import { useState, useEffect } from "react";

// Function to check if the array is sorted
const isSorted = (arr: number[]) => {
  return arr.every((value, index) => index === 0 || value >= arr[index - 1]);
};

// Function to shuffle an array
const shuffleArray = (arr: number[]): number[] => {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; // Swap elements
  }
  return shuffled;
};

export default function NumberSorterGame() {
  const initialNumbers = [5, 3, 8, 1, 4, 9, 2, 6, 7];

  // We now initialize numbers as an empty array initially
  const [numbers, setNumbers] = useState<number[]>([]);
  const [message, setMessage] = useState<string>("");

  // Shuffle numbers on the client side after component mounts
  useEffect(() => {
    setNumbers(shuffleArray(initialNumbers));
  }, []);

  const handleDragStart = (event: React.DragEvent, index: number) => {
    event.dataTransfer.setData("index", index.toString());
    // Reset the message when the user starts dragging
    setMessage("");
  };

  const handleDrop = (event: React.DragEvent, targetIndex: number) => {
    event.preventDefault();
    const draggedIndex = parseInt(event.dataTransfer.getData("index"));
    if (draggedIndex === targetIndex) return;

    const newNumbers = [...numbers];
    // Swap the numbers
    const temp = newNumbers[draggedIndex];
    newNumbers[draggedIndex] = newNumbers[targetIndex];
    newNumbers[targetIndex] = temp;

    setNumbers(newNumbers);

    // Check if the numbers are sorted
    if (isSorted(newNumbers)) {
      setMessage("Congratulations! You sorted the numbers!");
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  const handleReset = () => {
    // Randomize numbers on reset using shuffleArray
    setNumbers(shuffleArray(initialNumbers));
    setMessage("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-200 p-8">
      <div className="bg-white shadow-2xl rounded-lg p-8 max-w-xl w-full text-center relative">
        {/* Smaller Reset Button */}
        <button
          onClick={handleReset}
          className="absolute top-2 right-2 px-2 py-1 bg-black text-white rounded-md shadow-md hover:bg-gray-800 text-sm"
        >
          Reset
        </button>

        <h1 className="text-4xl font-extrabold text-gray-800 mb-6">
          Number Sorting Game
        </h1>

        <h2 className="text-xl font-semibold text-gray-700 mb-6">
          Drag and Drop the Numbers to Sort
        </h2>
        <div className="grid grid-cols-3 gap-4 mb-6 justify-items-center">
          {numbers.map((number, index) => (
            <div
              key={index}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDrop={(e) => handleDrop(e, index)}
              onDragOver={handleDragOver}
              className="flex items-center justify-center w-16 h-16 text-2xl bg-black text-white rounded-lg cursor-pointer transform transition-all duration-200 hover:scale-110 hover:bg-gray-800"
            >
              {number}
            </div>
          ))}
        </div>

        {message && (
          <div className="mt-6 text-lg font-semibold text-blue-500">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}
