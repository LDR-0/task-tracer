import { useState } from 'react';
import './App.css';
import HabitCard from './assets/components/HabitCard';
import ProgressBar from './assets/components/ProgressBar';

const DEFAULT_HABITS = [
  { name: 'Подъём', emoji: '⏰' },
  { name: 'Завтрак', emoji: '🍳' },
  { name: 'Утрение процедуры', emoji: '🛁' },
  { name: 'Работа', emoji: '💻' },
  { name: 'Дом', emoji: '🏠' },
  { name: 'Отбой', emoji: '🌙' },
];

function App() {
  const [habits, setHabits] = useState(DEFAULT_HABITS);
  const [checked, setChecked] = useState(() => DEFAULT_HABITS.map(() => false));
  const [newHabit, setNewHabit] = useState('');
  const [newEmoji, setNewEmoji] = useState('');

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
  };

  const percent = habits.length === 0 ? 0 : Math.round((checked.filter(Boolean).length / habits.length) * 100);

  return (
    <div className="app-container">
      <header>
        <h1>Трекер привычек</h1>
      </header>

      <ProgressBar percent={percent} />

      <form onSubmit={handleAdd} style={{display:'flex',gap:8,margin:'0.5rem 0'}}>
        <input value={newHabit} onChange={e => setNewHabit(e.target.value)} placeholder="Новая привычка" style={{flex:1,padding:8}} />
        <button type="submit" style={{padding:'0.4rem 0.8rem'}}>Добавить</button>
      </form>

      <div className="habits-list">
        {habits.map((h, idx) => (
          <HabitCard
            key={h.name + idx}
            habit={h.name}
            emoji={h.emoji}
            checked={checked[idx]}
            onCheck={() => handleToggle(idx)}
            onDelete={() => handleDelete(idx)}
          />
        ))}
      </div>

      <button className="reset-btn" onClick={handleReset}>Сбросить день</button>
    </div>
  );
}

export default App;
