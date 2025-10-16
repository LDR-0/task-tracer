import React from 'react';
import './DeleteHabbit.css';

export default function DeleteHabbit({ onDeleteAll }) {
  const handle = () => {
    const ok = window.confirm('Вы действительно хотите удалить все привычки? Это действие необратимо.');
    if (ok) onDeleteAll();
  };

  return (
    <button className="delete-habbit-all" onClick={handle} title="Удалить все привычки">Удалить все</button>
  );
}
