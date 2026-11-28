import React from 'react';

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACKSPACE']
];

/**
 * Keyboard Component
 * Renders the virtual interactive keyboard and updates key status colors.
 */
const Keyboard = ({ onKeyPress, letterStatuses = {} }) => {
  return (
    <div className="keyboard">
      {KEYBOARD_ROWS.map((row, rIdx) => (
        <div key={rIdx} className="keyboard-row">
          {row.map((key) => {
            const isWide = key === 'ENTER' || key === 'BACKSPACE';
            const status = letterStatuses[key] || '';
            const displayLabel = key === 'BACKSPACE' ? '⌫' : key;

            return (
              <button
                key={key}
                className={`key-btn ${isWide ? 'wide-key' : ''} ${status}`}
                onClick={() => onKeyPress(key)}
                aria-label={`Key ${key}`}
              >
                {displayLabel}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default Keyboard;
