import React, { useState, useEffect, useCallback } from 'react';
import GameBoard from './components/GameBoard';
import Keyboard from './components/Keyboard';
import Modal from './components/Modal';
import { evaluateGuess } from './components/Row';

const WORD_LIST = ['REACT', 'STACK', 'CODES', 'CLONE', 'STATE', 'HOOKS', 'BUILD', 'SMART'];

const getRandomWord = () => {
  const index = Math.floor(Math.random() * WORD_LIST.length);
  return WORD_LIST[index];
};

/**
 * App Component
 * Central state management for the React Wordle Clone application.
 */
function App() {
  const [solutionWord, setSolutionWord] = useState('REACT');
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS'); // 'IN_PROGRESS' | 'WON' | 'LOST'

  // Compute aggregated letter statuses for virtual keyboard feedback
  const getLetterStatuses = useCallback(() => {
    const statuses = {};

    pastGuesses.forEach((guess) => {
      const evaluations = evaluateGuess(guess, solutionWord);
      guess.split('').forEach((char, index) => {
        const evalStatus = evaluations[index];
        const currentStatus = statuses[char];

        if (evalStatus === 'correct') {
          statuses[char] = 'correct';
        } else if (evalStatus === 'present') {
          if (currentStatus !== 'correct') {
            statuses[char] = 'present';
          }
        } else if (evalStatus === 'absent') {
          if (!currentStatus) {
            statuses[char] = 'absent';
          }
        }
      });
    });

    return statuses;
  }, [pastGuesses, solutionWord]);

  // Handle key input logic (both physical & virtual)
  const handleKeyPress = useCallback((key) => {
    if (gameStatus !== 'IN_PROGRESS') return;

    const normalizedKey = key.toUpperCase();

    if (normalizedKey === 'ENTER') {
      if (currentGuess.length !== 5) {
        return; // Reject incomplete 5-letter guess
      }

      const nextPastGuesses = [...pastGuesses, currentGuess.toUpperCase()];
      setPastGuesses(nextPastGuesses);
      setCurrentGuess('');

      if (currentGuess.toUpperCase() === solutionWord.toUpperCase()) {
        setGameStatus('WON');
      } else if (nextPastGuesses.length >= 6) {
        setGameStatus('LOST');
      }
    } else if (normalizedKey === 'BACKSPACE' || normalizedKey === 'DELETE') {
      setCurrentGuess((prev) => prev.slice(0, -1));
    } else if (/^[A-Z]$/.test(normalizedKey)) {
      if (currentGuess.length < 5) {
        setCurrentGuess((prev) => prev + normalizedKey);
      }
    }
  }, [currentGuess, pastGuesses, solutionWord, gameStatus]);

  // Physical Keyboard Listener with useEffect
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.altKey || event.metaKey) return;
      
      let key = event.key;
      if (key === 'Backspace' || key === 'Delete') {
        key = 'BACKSPACE';
      } else if (key === 'Enter') {
        key = 'ENTER';
      }
      handleKeyPress(key);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyPress]);

  // Restart / Reset Game Handler
  const handleRestart = () => {
    setSolutionWord(getRandomWord());
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
  };

  return (
    <div className="wordle-app">
      <header className="header">
        <h1>Wordle React</h1>
      </header>

      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        solutionWord={solutionWord}
        gameStatus={gameStatus}
      />

      <Keyboard
        onKeyPress={handleKeyPress}
        letterStatuses={getLetterStatuses()}
      />

      <Modal
        gameStatus={gameStatus}
        solutionWord={solutionWord}
        guessCount={pastGuesses.length}
        onRestart={handleRestart}
      />
    </div>
  );
}

export default App;
