import React from 'react';

export default function Result({ score, total, onReview, onHome }) {
  const percentage = (score / total) * 100;
  
  let message = "Precisa praticar mais!";
  let color = "var(--error-color)";
  
  if (percentage >= 80) {
    message = "Excelente trabalho!";
    color = "var(--success-color)";
  } else if (percentage >= 50) {
    message = "Bom resultado, mas pode melhorar!";
    color = "#eab308"; // yellow
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '2rem', textAlign: 'center' }}>
      
      <div style={{ position: 'relative', width: '150px', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: 'rgba(30, 41, 59, 0.5)', border: `4px solid ${color}`, boxShadow: `0 0 30px ${color}40` }}>
        <h1 style={{ fontSize: '3rem', margin: 0, color }}>{score}/{total}</h1>
      </div>

      <div>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{message}</h2>
        <p>Você acertou {percentage.toFixed(0)}% das células.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '300px', marginTop: '2rem' }}>
        <button className="btn btn-primary btn-block" onClick={onReview}>
          Revisar Respostas
        </button>
        <button className="btn btn-secondary btn-block" onClick={onHome}>
          Voltar ao Início
        </button>
      </div>
    </div>
  );
}
