
import React from 'react';
import LetterBox from './components/LetterBox';

const spanishAlphabet = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'Ñ', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'
];

const letterPronunciations: { [key: string]: string } = {
  'A': 'a',
  'B': 've',
  'C': 'cee',
  'D': 'de',
  'E': 'e',
  'F': 'efe',
  'G': 'ge',
  'H': 'hache',
  'I': 'i',
  'J': 'jota',
  'K': 'ka',
  'L': 'ele',
  'M': 'eme',
  'N': 'ene',
  'Ñ': 'eñe',
  'O': 'o',
  'P': 'pe',
  'Q': 'ku',
  'R': 'erre',
  'S': 'ese',
  'T': 'te',
  'U': 'u',
  'V': 'uve',
  'W': 'uve doble',
  'X': 'equis',
  'Y': 'i griega',
  'Z': 'zeta'
};

const App: React.FC = () => {
  const handleLetterClick = (letter: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();

      const textToSpeak = letterPronunciations[letter] || letter;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'es-ES'; // Spanish from Spain
      utterance.rate = 0.7; // Slower rate to elongate the sound
      utterance.pitch = 1.1;
      utterance.volume = 1; // Set volume to maximum (0 to 1)
      
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Tu navegador no soporta la síntesis de voz.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 to-indigo-200 flex flex-col items-center justify-center p-4 font-sans">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-6xl font-extrabold text-indigo-700 tracking-tight">
          Alfabeto Interactivo
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mt-2 max-w-2xl mx-auto">
          Presiona una letra para escuchar su nombre en español. ¡Una forma divertida de aprender!
        </p>
      </header>
      <main className="w-full max-w-4xl px-4">
        <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9 gap-3 md:gap-4">
          {spanishAlphabet.map((letter) => (
            <LetterBox
              key={letter}
              letter={letter}
              onClick={handleLetterClick}
            />
          ))}
        </div>
      </main>
      <footer className="mt-10 text-center text-gray-600 text-sm">
        <p>Creado con React, Tailwind CSS y la Web Speech API.</p>
      </footer>
    </div>
  );
};

export default App;
