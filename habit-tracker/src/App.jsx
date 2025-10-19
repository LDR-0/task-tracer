import { useState, useEffect } from 'react';
import './App.css';
import HabitCard from './assets/components/HabitCard';
import ProgressBar from './assets/components/ProgressBar';
import CangeTheme from './assets/components/CangeTheme';
import DeleteHabbit from './assets/components/DeleteHabbit';
import RedactHabbit from './assets/components/RedactHabbit';

const DEFAULT_HABITS = [
  { name: 'Подъём', emoji: '⏰' },
  { name: 'Завтрак', emoji: '🍳' },
  { name: 'Утрение процедуры', emoji: '🛁' },
  { name: 'Работа', emoji: '💻' },
  { name: 'Дом', emoji: '🏠' },
  { name: 'Отбой', emoji: '🌙' },
];

function App() {
  const [habits, setHabits] = useState(() => {
    try {
      const raw = window.localStorage.getItem('habits');
      if (raw) return JSON.parse(raw);
    } catch {
      /* ignore */
    }
    return DEFAULT_HABITS;
  });

  const [checked, setChecked] = useState(() => {
    try {
      const raw = window.localStorage.getItem('checked');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      /* ignore */
    }
    return DEFAULT_HABITS.map(() => false);
  });
  const [newHabit, setNewHabit] = useState('');
  const [newEmoji, setNewEmoji] = useState('');
  const [editingIdx, setEditingIdx] = useState(null);

  const handleToggle = idx => {
    setChecked(prev => {
      const next = [...prev];
      next[idx] = !next[idx];
      return next;
    });
  };

  const handleReset = () => setChecked(habits.map(() => false));

  const handleAdd = e => {
    e.preventDefault();
    const name = newHabit.trim();
    const emoji = newEmoji.trim() || '🔹';
    if (!name) return;
    if (habits.some(h => h.name === name)) {
      setNewHabit('');
      setNewEmoji('');
      return;
    }
    setHabits(hs => [...hs, { name, emoji }]);
    setChecked(prev => [...prev, false]);
    setNewHabit('');
    setNewEmoji('');
  };

  const handleDelete = idx => {
    setHabits(prev => prev.filter((_, i) => i !== idx));
    setChecked(prev => prev.filter((_, i) => i !== idx));
    if (editingIdx === idx) setEditingIdx(null);
  };

  useEffect(() => {
    setChecked(prev => {
      if (!Array.isArray(prev)) return habits.map(() => false);
      if (prev.length === habits.length) return prev;
      if (prev.length < habits.length) return [...prev, ...Array(habits.length - prev.length).fill(false)];
      return prev.slice(0, habits.length);
    });
  }, [habits]);

  useEffect(() => {
    try {
      window.localStorage.setItem('habits', JSON.stringify(habits));
      window.localStorage.setItem('checked', JSON.stringify(checked));
    } catch {
      /* ignore */
    }
  }, [habits, checked]);

  const handleEditSave = (idx, { name, emoji }) => {
    setHabits(prev => prev.map((h, i) => i === idx ? { name, emoji } : h));
    setEditingIdx(null);
  };

  const percent = habits.length === 0 ? 0 : Math.round((checked.filter(Boolean).length / habits.length) * 100);

  return (
    <div className="app-container">
      <header>
        <h1>Трекер привычек</h1>
        <CangeTheme />
      </header>

      <ProgressBar percent={percent} />

      <form onSubmit={handleAdd} style={{display:'flex',gap:8,margin:'0.5rem 0'}}>
        <input value={newHabit} onChange={e => setNewHabit(e.target.value)} placeholder="Новая привычка" style={{flex:1,padding:8}} />
        <button type="submit" style={{padding:'0.4rem 0.8rem'}}>Добавить</button>
      </form>

      <div className="habits-list">
        {habits.map((h, idx) => (
          <div key={h.name + idx} style={{position:'relative'}}>
            <HabitCard
              habit={h.name}
              emoji={h.emoji}
              checked={checked[idx]}
              onCheck={() => handleToggle(idx)}
              onDelete={() => handleDelete(idx)}
              onEdit={() => setEditingIdx(idx)}
            />
            {editingIdx === idx && (
              <RedactHabbit
                initialName={h.name}
                initialEmoji={h.emoji}
                onSave={(data) => handleEditSave(idx, data)}
                onCancel={() => setEditingIdx(null)}
              />
            )}
          </div>
        ))}
      </div>

      <div style={{display:'flex',gap:8,marginTop:12}}>
        <button className="reset-btn" onClick={handleReset}>Сбросить день</button>
        <DeleteHabbit onDeleteAll={() => { setHabits([]); setChecked([]); }} />
      </div>
    </div>
  );
}

export default App;
