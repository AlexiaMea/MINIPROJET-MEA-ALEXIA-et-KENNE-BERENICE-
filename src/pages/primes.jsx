import { useState, useCallback } from 'react';
import { usePrimeStore } from '../stores/usePrimeStore.js';
import { isPrime } from '../service/verifIsPrime.js';

const premiers = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];

export default function PrimesPage() {
  const [input, setInput] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const { number, setNumber, reset, showResult } = usePrimeStore();

  const genererNombrePremier = useCallback(() => {
    const premier = premiers[Math.floor(Math.random() * premiers.length)];
    setInput(String(premier));
    setNumber(premier);
    setErrorMessage('');
  }, [setNumber]);

  const verifierNombre = useCallback(() => {
    const valeur = Number(input);
    if (!input || isNaN(valeur) || valeur < 1 || !Number.isInteger(valeur)) {
      setErrorMessage('Veuillez entrer un nombre entier ≥ 1');
      return;
    }
    if (valeur > 50) {
      setErrorMessage('le nombre doit etre compris entre 1 et 50');
      return;
    }
    setErrorMessage('');
    setNumber(valeur);
  }, [input, setNumber]);

  const handleReset = useCallback(() => {
    reset();
    setInput('');
    setErrorMessage('');
  }, [reset]);

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-4xl mx-auto text-center px-4">

        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          Vérificateur de Nombres Premiers
        </h1>
        <hr className="border-gray-400 mb-10" />

        <div className="bg-white rounded-xl shadow-xl p-8">

          <input
            type="number"
            min="1"
            max="50"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Entrez un nombre entier (1-50)"
            className="w-80 px-4 py-6 text-5xl font-medium text-center border-4 border-blue-500 rounded-lg focus:outline-none focus:border-blue-700 mb-6"
          />

          {errorMessage && (
            <p className="text-red-600 font-bold text-lg mb-6">{errorMessage}</p>
          )}

          <hr className="border-gray-400 mb-8" />

          <div className="flex flex-wrap justify-center gap-6">

            <button
              onClick={verifierNombre}
              className="px-10 py-5 bg-green-600 hover:bg-green-700 text-white text-xl font-bold rounded-lg shadow-md transition"
            >
              Vérifier
            </button>

            <button
              onClick={genererNombrePremier}
              className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold rounded-lg shadow-md transition"
            >
              Générer aleatoirement
            </button>

            <button
              onClick={handleReset}
              className="px-10 py-5 bg-red-600 hover:bg-red-700 text-white text-xl font-bold rounded-lg shadow-md transition"
            >
              Reset
            </button>

          </div>
        </div>

        {showResult && number != null && (
          <div className="mt-12">
            <p className="text-8xl font-extrabold text-blue-700">{number}</p>
            <p className="text-5xl font-bold mt-6">
              {isPrime(number) ? (
                <span className="text-green-600">EST PREMIER !</span>
              ) : (
                <span className="text-red-600">N'EST PAS PREMIER</span>
              )}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}