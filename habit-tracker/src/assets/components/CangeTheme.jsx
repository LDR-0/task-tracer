
import React, { useEffect, useState } from 'react';
import './CangeTheme.css';

export default function CangeTheme() {
		const [theme, setTheme] = useState(() => {
			try {
				const saved = window.localStorage.getItem('theme');
				if (saved === 'dark' || saved === 'light') return saved;
			} catch {
				/* ignore */
			}
			return 'light';
		});

	useEffect(() => {
		document.body.classList.remove('light', 'dark');
		document.body.classList.add(theme);
		try { window.localStorage.setItem('theme', theme); } catch { /* ignore */ }
	}, [theme]);

	const toggle = () => setTheme(t => (t === 'light' ? 'dark' : 'light'));

	return (
		<button className={`change-theme ${theme}`} onClick={toggle} aria-label="Toggle theme">
			{theme === 'dark' ? '🌙' : '☀️'}
		</button>
	);
}
