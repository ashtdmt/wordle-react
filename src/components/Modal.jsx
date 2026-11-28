import React from 'react';

/**
 * Modal Component
 * Renders Game Over dialogs upon Win or Loss state.
 */
const Modal = ({ gameStatus, solutionWord, guessCount, onRestart }) => {
  if (gameStatus === 'IN_PROGRESS') return null;

  const isWin = gameStatus === 'WON';

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>{isWin ? '🎉 Splendid!' : '💀 Game Over'}</h2>
        <p>
          {isWin ? (
            `You solved the Wordle in ${guessCount} ${guessCount === 1 ? 'attempt' : 'attempts'}!`
          ) : (
            <>
              The hidden target word was{' '}
              <span className="solution-highlight">{solutionWord.toUpperCase()}</span>.
            </>
          )}
        </p>
        <button className="restart-btn" onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  );
};

export default Modal;
