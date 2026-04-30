import React, { useState, useRef } from 'react';
import { addCustomQuestion, getCustomQuestions, removeCustomQuestion } from '../utils/questionManager';

const CATEGORIAS = ['Série Branca', 'Série Vermelha', 'Plaquetas'];

export default function Admin({ onHome }) {
  const [imagePreview, setImagePreview] = useState(null);
  const [imageDataUrl, setImageDataUrl] = useState(null);
  const [respostas, setRespostas] = useState('');
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const [descricao, setDescricao] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [customList, setCustomList] = useState(getCustomQuestions());
  const fileRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Redimensiona para economizar espaço no localStorage
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX = 800;
        let w = img.width, h = img.height;
        if (w > MAX || h > MAX) {
          if (w > h) { h = Math.round(h * MAX / w); w = MAX; }
          else       { w = Math.round(w * MAX / h); h = MAX; }
        }
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.75);
        setImagePreview(dataUrl);
        setImageDataUrl(dataUrl);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!imageDataUrl) {
      setFeedback({ type: 'error', msg: 'Selecione uma imagem.' });
      return;
    }

    const respostasArray = respostas
      .split(',')
      .map(r => r.trim())
      .filter(r => r.length > 0);

    if (respostasArray.length === 0) {
      setFeedback({ type: 'error', msg: 'Adicione pelo menos uma resposta aceita.' });
      return;
    }

    addCustomQuestion({
      imageDataUrl,
      respostasAceitas: respostasArray,
      categoria,
      descricao
    });

    // Reset
    setImagePreview(null);
    setImageDataUrl(null);
    setRespostas('');
    setDescricao('');
    if (fileRef.current) fileRef.current.value = '';
    setCustomList(getCustomQuestions());
    setFeedback({ type: 'success', msg: '✓ Questão adicionada com sucesso!' });
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleRemove = (id) => {
    removeCustomQuestion(id);
    setCustomList(getCustomQuestions());
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1.5rem' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Cadastrar Questão</h2>
        <button className="btn btn-secondary" onClick={onHome} style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
          Voltar
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        {/* Image Upload */}
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.95rem' }}>
            Imagem da Lâmina
          </label>
          <label className="glass-panel" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            height: imagePreview ? 'auto' : '160px',
            cursor: 'pointer', overflow: 'hidden', position: 'relative',
            borderStyle: 'dashed', borderWidth: '2px'
          }}>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" style={{ width: '100%', maxHeight: '300px', objectFit: 'contain' }} />
            ) : (
              <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>📷</div>
                <div>Toque para selecionar ou tirar foto</div>
              </div>
            )}
          </label>
        </div>

        {/* Respostas Aceitas */}
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.95rem' }}>
            Respostas Aceitas <span style={{ fontWeight: 400, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>(separe por vírgula)</span>
          </label>
          <input
            type="text"
            className="input-field"
            placeholder="Ex: Neutrófilo segmentado, Segmentado, Neutrófilo"
            value={respostas}
            onChange={(e) => setRespostas(e.target.value)}
          />
        </div>

        {/* Descrição */}
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.95rem' }}>
            Descrição <span style={{ fontWeight: 400, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>(opcional)</span>
          </label>
          <input
            type="text"
            className="input-field"
            placeholder="Ex: 2 neutrófilos segmentados, 1 linfócito"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </div>

        {/* Categoria */}
        <div>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.95rem' }}>
            Categoria
          </label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {CATEGORIAS.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoria(cat)}
                className={categoria === cat ? 'btn btn-primary' : 'btn btn-secondary'}
                style={{ padding: '8px 16px', fontSize: '0.9rem' }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback */}
        {feedback && (
          <div style={{
            padding: '12px',
            borderRadius: '8px',
            background: feedback.type === 'success' ? 'rgba(16,185,129,0.15)' : 'rgba(244,63,94,0.15)',
            color: feedback.type === 'success' ? 'var(--success-color)' : 'var(--error-color)',
            fontWeight: 600,
            textAlign: 'center'
          }}>
            {feedback.msg}
          </div>
        )}

        {/* Submit */}
        <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '0.5rem' }}>
          Adicionar ao Banco
        </button>
      </form>

      {/* Lista de questões cadastradas pelo usuário */}
      {customList.length > 0 && (
        <div style={{ marginTop: '1rem' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>
            Questões cadastradas ({customList.length})
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingBottom: '2rem' }}>
            {customList.map(q => (
              <div key={q.id} className="glass-panel" style={{ padding: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                <img
                  src={q.url_imagem}
                  alt={q.descricao}
                  style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '4px' }}>
                    {q.respostas_aceitas[0]}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {q.categoria} • {q.respostas_aceitas.length} sinônimos
                  </div>
                </div>
                <button
                  onClick={() => handleRemove(q.id)}
                  style={{
                    background: 'rgba(244,63,94,0.15)', border: 'none', color: 'var(--error-color)',
                    width: '36px', height: '36px', borderRadius: '8px', cursor: 'pointer',
                    fontSize: '1.2rem', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
