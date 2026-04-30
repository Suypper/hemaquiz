import React from 'react';

export default function Review({ history, onHome }) {
  if (!history || history.length === 0) {
    return (
      <div className="animate-fade-in" style={{ textAlign: 'center', marginTop: '4rem' }}>
        <p>Nenhum histórico encontrado.</p>
        <button className="btn btn-primary" onClick={onHome} style={{ marginTop: '1rem' }}>Voltar</button>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Revisão</h2>
        <button className="btn btn-secondary" onClick={onHome} style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
          Voltar
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2rem', paddingBottom: '2rem' }}>
        {history.map((item, index) => (
          <div key={index} className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 'bold' }}>Questão {index + 1}</span>
              {item.isCorrect ? (
                <span style={{ color: 'var(--success-color)', fontWeight: 'bold' }}>✓ Acertou</span>
              ) : (
                <span style={{ color: 'var(--error-color)', fontWeight: 'bold' }}>✗ Errou</span>
              )}
            </div>
            
            <img 
              src={item.url_imagem} 
              alt={`Questão ${index + 1}`} 
              style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px' }}
            />
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.95rem' }}>
              <div>
                <span style={{ color: 'var(--text-secondary)' }}>Sua resposta: </span>
                <span style={{ color: item.isCorrect ? 'var(--success-color)' : 'var(--error-color)', fontWeight: 600 }}>
                  {item.userInput || '(em branco)'}
                </span>
              </div>
              
              {!item.isCorrect && (
                <div>
                  <span style={{ color: 'var(--text-secondary)' }}>Respostas aceitas: </span>
                  <span style={{ color: 'var(--success-color)', fontWeight: 600 }}>
                    {item.respostas_aceitas.join(' / ')}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
