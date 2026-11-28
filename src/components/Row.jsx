import React from 'react';
import Tile from './Tile';

/**
 * Evaluates a submitted 5-letter guess against the target solution word.
 * Correctly accounts for duplicate letters.
 */
export const evaluateGuess = (guess, solution) => {
  const result = Array(5).fill('absent');
  const solutionChars = solution.toUpperCase().split('');
  const guessChars = guess.toUpperCase().split('');
  const charCounts = {};

  // First pass: Count available solution chars & identify correct matches (Green)
  solutionChars.forEach((char, index) => {
    if (guessChars[index] === char) {
      result[index] = 'correct';
    } else {
      charCounts[char] = (charCounts[char] || 0) + 1;
    }
  });

  // Second pass: Identify present matches (Yellow)
  guessChars.forEach((char, index) => {
    if (result[index] !== 'correct') {
      if (charCounts[char] && charCounts[char] > 0) {
        result[index] = 'present';
        charCounts[char] -= 1;
      }
    }
  });

  return result;
};

/**
 * Row Component
 * Renders a row of 5 tiles representing a past, current, or future guess.
 */
const Row = ({ guess = '', isSubmitted = false, isCurrent = false, solutionWord = '' }) => {
  const letters = guess.padEnd(5, '').split('').slice(0, 5);
  const statuses = isSubmitted ? evaluateGuess(guess, solutionWord) : Array(5).fill('');

  return (
    <div className="grid-row">
      {letters.map((char, idx) => (
        <Tile
          key={idx}
          value={char}
          status={statuses[idx]}
          isFilled={!isSubmitted && isCurrent && Boolean(char.trim())}
        />
      ))}
    </div>
  );
};

export default Row;
