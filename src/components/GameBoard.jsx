import React from 'react';
import Row from './Row';

/**
 * GameBoard Component
 * Renders the 6x5 matrix grid of guess attempts.
 */
const GameBoard = ({ pastGuesses = [], currentGuess = '', solutionWord = '', gameStatus = 'IN_PROGRESS' }) => {
  const totalRows = 6;
  const rows = [];

  for (let i = 0; i < totalRows; i++) {
    if (i < pastGuesses.length) {
      // Submitted guess row
      rows.push(
        <Row
          key={i}
          guess={pastGuesses[i]}
          isSubmitted={true}
          solutionWord={solutionWord}
        />
      );
    } else if (i === pastGuesses.length && gameStatus === 'IN_PROGRESS') {
      // Current active typing row
      rows.push(
        <Row
          key={i}
          guess={currentGuess}
          isSubmitted={false}
          isCurrent={true}
          solutionWord={solutionWord}
        />
      );
    } else {
      // Empty future row
      rows.push(
        <Row
          key={i}
          guess=""
          isSubmitted={false}
          solutionWord={solutionWord}
        />
      );
    }
  }

  return <div className="game-board">{rows}</div>;
};

export default GameBoard;
