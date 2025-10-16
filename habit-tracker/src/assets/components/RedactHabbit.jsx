import React, { useState } from 'react';
import './RedactHabbit.css';

export default function RedactHabbit({ initialName = '', initialEmoji = '', onSave, onCancel }) {
  const [name, setName] = useState(initialName);
  const [emoji, setEmoji] = useState(initialEmoji);

  const handleSave = e => {
    e.preventDefault();
    const n = name.trim();
    if (!n) return;
    onSave({ name: n, emoji: emoji.trim() || '🔹' });
  };

  return (
    <form className="redact-form" onSubmit={handleSave}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Название" />
      <input value={emoji} onChange={e => setEmoji(e.target.value)} placeholder="Эмодзи" style={{width:64,textAlign:'center'}} />
      <button type="submit">Сохранить</button>
      <button type="button" onClick={onCancel}>Отмена</button>
    </form>
  );
}
