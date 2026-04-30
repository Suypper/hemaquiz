import React from 'react';
import { getQuestionCount } from '../utils/questionManager';

export default function Home({ onStart, onHistory, onAdmin, hasHistory }) {
  const totalQuestions = getQuestionCount();

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '2rem', textAlign: 'center' }}>
      <div>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>HemaQuiz</h1>
        <p style={{ fontSize: '1.1rem', maxWidth: '400px' }}>
          Treinamento prático de identificação morfológica de células sanguíneas via active recall.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '300px' }}>
        <button className="btn btn-primary btn-block animate-pulse" onClick={onStart}>
          Iniciar Quiz (10 Questões)
        </button>

        {hasHistory && (
          <button className="btn btn-secondary btn-block" onClick={onHistory}>
            Ver Última Sessão
          </button>
        )}

        <button className="btn btn-secondary btn-block" onClick={onAdmin} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <span>➕</span> Cadastrar Questão
        </button>
      </div>

      <div style={{ marginTop: 'auto', padding: '1rem' }}>
        <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>
          {totalQuestions} questões no banco • Série Branca, Vermelha & Plaquetas
        </p>
      </div>
    </div>
  );
}
