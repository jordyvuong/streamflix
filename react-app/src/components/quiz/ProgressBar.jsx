
/**
 * Composant ProgressBar - Barre de progression du quiz
 * @param {number} current - Question actuelle (0-based index)
 * @param {number} total - Nombre total de questions
 */
function ProgressBar({ current, total }) {
  const percentage = ((current + 1) / total) * 100;

  return (
    <div className="quiz-progress-container">
      <div className="progress-info">
        <span className="progress-text">
          Question {current + 1} / {total}
        </span>
        <span className="progress-percentage">{Math.round(percentage)}%</span>
      </div>
      <div className="progress-bar-wrapper">
        <div
          className="progress-bar-fill"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressBar;
