
import React from 'react';

interface LetterBoxProps {
  letter: string;
  onClick: (letter: string) => void;
}

const LetterBox: React.FC<LetterBoxProps> = ({ letter, onClick }) => {
  return (
    <div
      onClick={() => onClick(letter)}
      className="flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-xl shadow-lg aspect-square cursor-pointer select-none transition-all duration-200 ease-in-out hover:shadow-2xl hover:scale-110 hover:bg-white active:scale-100 active:bg-indigo-100 border border-gray-200"
      role="button"
      aria-label={`Letra ${letter}`}
    >
      <span className="text-4xl sm:text-5xl md:text-6xl font-bold text-indigo-800">
        {letter}
      </span>
    </div>
  );
};

export default LetterBox;
