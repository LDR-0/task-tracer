import './ProgressBar.css';

export default function ProgressBar({ percent }) {
	return (
		<div className="progress-bar-container">
			<div className="progress-bar" style={{ width: `${percent}%` }} />
			<span className="progress-label">{percent}%</span>
		</div>
	);
}
