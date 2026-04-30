import React, { useEffect, useRef } from 'react';

export default function SmartInput({ value, onChange, onSubmit }) {
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus the input whenever the component mounts (e.g. new question)
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [value]); // You might not want to focus on every value change, but definitely on mount.
  // Actually, better to focus on mount or when a specific prop changes, e.g. questionId.

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSubmit();
    }
  };

  return (
    <input
      ref={inputRef}
      type="text"
      className="input-field"
      placeholder="Digite o nome da célula..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="none"
      spellCheck="false"
    />
  );
}
