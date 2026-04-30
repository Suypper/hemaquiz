import React, { useState, useEffect } from 'react';
import ImageViewer from '../components/ImageViewer';
import SmartInput from '../components/SmartInput';

export default function Quiz({ quizLogic, onFinish, onQuit }) {
  const { currentQuestion, currentIndex, totalQuestions, isFinished, submitAnswer } = quizLogic;
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (isFinished) {
      onFinish();
    }
  }, [isFinished, onFinish]);

  const handleSubmit = () => {
    if (!inputValue.trim()) return;
    submitAnswer(inputValue);
    setInputValue('');
  };

  const handleQuit = () => {
    if (window.confirm('Tem certeza que quer sair? A sessão atual será perdida.')) {
      onQuit();
    }
  };

  if (!currentQuestion) return <div>Carregando...</div>;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1.5rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          onClick={handleQuit}
          style={{
            background: 'rgba(255,255,255,0.08)', border: 'none', color: 'var(--text-secondary)',
            padding: '6px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem',
            fontFamily: 'var(--font-family)', fontWeight: 600, transition: 'all 0.2s ease'
          }}
        >
          ← Sair
        </button>
        <span style={{ fontWeight: 'bold', color: 'var(--text-secondary)' }}>
          {currentIndex + 1}/{totalQuestions}
        </span>
        <span style={{ fontSize: '0.85rem', padding: '4px 12px', background: 'rgba(255,255,255,0.1)', borderRadius: '20px' }}>
          {currentQuestion.categoria}
        </span>
      </div>

      {/* Image Viewer */}
      <ImageViewer src={currentQuestion.url_imagem} alt="Lâmina microscópica" />
      
      {/* Input Area */}
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <p style={{ textAlign: 'center', fontSize: '1.1rem', fontWeight: 600 }}>Identifique a célula apontada:</p>
        
        {/* Passamos o id da questão como key para forçar remount e garantir o autoFocus nativo do React sempre */}
        <SmartInput 
          key={currentQuestion.id + '-' + currentIndex}
          value={inputValue} 
          onChange={setInputValue} 
          onSubmit={handleSubmit} 
        />

        <button className="btn btn-primary btn-block" onClick={handleSubmit} disabled={!inputValue.trim()}>
          Confirmar
        </button>
      </div>

    </div>
  );
}
