import { useState } from 'react';
import './HabitCard.css';

export default function HabitCard({ habit, emoji, checked, onCheck }) {
	const [animate, setAnimate] = useState(false);

	const handleCheck = () => {
		setAnimate(true);
		onCheck();
		setTimeout(() => setAnimate(false), 400);
	};

		return (
			<div className={`habit-card ${checked ? 'checked' : ''} ${animate ? 'pop' : ''}`}>
				<span className="habit-emoji">{emoji}</span>
				<span className="habit-name">{habit}</span>
				<input
					type="checkbox"
					checked={checked}
					onChange={handleCheck}
					className="habit-checkbox"
				/>
			</div>
		);
}
