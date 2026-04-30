import React, { useState } from 'react';
import Home from './views/Home';
import Quiz from './views/Quiz';
import Result from './views/Result';
import Review from './views/Review';
import Admin from './views/Admin';
import { useQuizLogic } from './hooks/useQuizLogic';

export default function App() {
  const [currentView, setCurrentView] = useState('HOME'); // HOME, QUIZ, RESULT, REVIEW, ADMIN
  const quizLogic = useQuizLogic();

  const handleStartQuiz = () => {
    quizLogic.startNewGame();
    setCurrentView('QUIZ');
  };

  const handleFinishQuiz = () => {
    setCurrentView('RESULT');
  };

  const handleViewReview = () => {
    setCurrentView('REVIEW');
  };

  const handleBackToHome = () => {
    setCurrentView('HOME');
  };

  const handleOpenAdmin = () => {
    setCurrentView('ADMIN');
  };

  return (
    <div className="view-container">
      {currentView === 'HOME' && (
        <Home onStart={handleStartQuiz} onHistory={handleViewReview} onAdmin={handleOpenAdmin} hasHistory={quizLogic.history.length > 0} />
      )}
      {currentView === 'QUIZ' && (
        <Quiz quizLogic={quizLogic} onFinish={handleFinishQuiz} onQuit={handleBackToHome} />
      )}
      {currentView === 'RESULT' && (
        <Result score={quizLogic.score} total={quizLogic.totalQuestions} onReview={handleViewReview} onHome={handleBackToHome} />
      )}
      {currentView === 'REVIEW' && (
        <Review history={quizLogic.history} onHome={handleBackToHome} />
      )}
      {currentView === 'ADMIN' && (
        <Admin onHome={handleBackToHome} />
      )}
    </div>
  );
}
