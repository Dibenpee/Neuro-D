"use client";

import Link from "next/link";
import HeaderComponent from "@/components/header-component";
import Layout from "@/components/layout";

export default function GamesPage() {
  return (
    <>
      <HeaderComponent />
      <div
        className="flex flex-col items-center justify-center min-h-screen bg-cover bg-center p-8 relative"
         style={{
           backgroundImage:
             "url('https://t4.ftcdn.net/jpg/06/51/06/93/360_F_651069347_PS7XGYxIFHWP8q04xdCqSUCSqDZR89aQ.jpg')", 
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50 z-0"></div>
        <h1 className="text-4xl font-extrabold text- mb-12 text-center z-10">
          Choose a Game
        </h1>
        <div className="flex gap-12 z-10">
          <Link href="/games/number-sorter">
            <button className="w-48 h-48 bg-gray-300 text-black rounded-lg shadow-lg hover:bg-gray-400 transform transition-all duration-300 hover:scale-105 text-xl font-semibold flex items-center justify-center">
              Number Sorting Game
            </button>
          </Link>
          <Link href="/games/memory-game">
            <button className="w-48 h-48 bg-gray-300 text-black rounded-lg shadow-lg hover:bg-gray-400 transform transition-all duration-300 hover:scale-105 text-xl font-semibold flex items-center justify-center">
              Memory Game
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
