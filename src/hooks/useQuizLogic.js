import { useState, useEffect } from 'react';
import { getAllQuestions } from '../utils/questionManager';
import { checkAnswer } from '../utils/validator';

export function useQuizLogic() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]); // [{ questionId, userInput, isCorrect, expectedAnswers }]
  const [isFinished, setIsFinished] = useState(false);

  // Initialize quiz with 10 random questions
  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    // Busca todas as questões (estáticas + custom)
    const allQuestions = getAllQuestions();
    // Shuffle and pick 10 (or all if less than 10)
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 10);

    setQuestions(selected);
    setCurrentIndex(0);
    setScore(0);
    setHistory([]);
    setIsFinished(false);
  };

  const currentQuestion = questions[currentIndex];

  const submitAnswer = (userInput) => {
    if (!currentQuestion) return;

    const isCorrect = checkAnswer(userInput, currentQuestion.respostas_aceitas);

    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setHistory(prev => [...prev, {
      ...currentQuestion,
      userInput,
      isCorrect
    }]);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  return {
    currentQuestion,
    currentIndex,
    totalQuestions: questions.length,
    score,
    history,
    isFinished,
    submitAnswer,
    startNewGame
  };
}
