import React from 'react';

/**
 * Tile Component
 * Renders an individual letter tile inside a Wordle row.
 * Dynamic class names control pop animations and green/yellow/gray status backgrounds.
 */
const Tile = ({ value = '', status = '', isFilled = false }) => {
  const classNames = [
    'tile',
    status,
    isFilled ? 'filled' : ''
  ].filter(Boolean).join(' ');

  return (
    <div class={classNames} className={classNames}>
      {value}
    </div>
  );
};

export default Tile;
