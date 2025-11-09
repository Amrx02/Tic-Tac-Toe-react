import React from "react";

const Square = ({ value, onSquareClick }) => {
  const color =
    value === "X"
      ? "text-pink-500"
      : value === "O"
      ? "text-cyan-400"
      : "text-gray-200";

  return (
    <button
      onClick={onSquareClick}
      className={`
        w-24 h-24 m-1 rounded-2xl font-bold text-4xl flex items-center justify-center
        bg-gray-800 border border-gray-700 transition-all duration-200
        hover:bg-gray-700 hover:scale-105 active:scale-95 shadow-md hover:shadow-lg
        ${color}
      `}
    >
      {value}
    </button>
  );
};

export default Square;
