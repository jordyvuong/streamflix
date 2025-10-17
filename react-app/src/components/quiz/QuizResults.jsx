import { useNavigate } from 'react-router-dom';

/**
 * Composant QuizResults - Écran de résultats du quiz
 * Affiche le score, un message personnalisé et le détail de toutes les réponses
 * @param {number} score - Score obtenu (nombre de bonnes réponses)
 * @param {number} total - Nombre total de questions
 * @param {array} questions - Tableau des questions
 * @param {array} userAnswers - Tableau des réponses de l'utilisateur
 * @param {function} onRestart - Callback pour recommencer le quiz
 */
function QuizResults({ score, total, questions, userAnswers, onRestart }) {
  const navigate = useNavigate();
  const percentage = Math.round((score / total) * 100);

  // Message personnalisé selon le score
  const getMessage = () => {
    if (score <= 3) {
      return {
        text: "Vous devriez regarder plus de films ! 🎬",
        emoji: "😅",
        color: "#ff6b6b"
      };
    } else if (score <= 6) {
      return {
        text: "Pas mal ! Un vrai amateur de cinéma 🍿",
        emoji: "😊",
        color: "#ffd93d"
      };
    } else if (score <= 8) {
      return {
        text: "Excellent ! Vous êtes un cinéphile confirmé 🌟",
        emoji: "🎉",
        color: "#6bcf7f"
      };
    } else {
      return {
        text: "Parfait ! Vous êtes un expert du 7ème art ! 🏆",
        emoji: "🏆",
        color: "#ffd700"
      };
    }
  };

  const message = getMessage();

  return (
    <div className="quiz-results-container">
      <div className="quiz-results-content">
        {/* Score global */}
        <div className="results-header">
          <div className="score-emoji">{message.emoji}</div>
          <h1 className="results-title">Quiz terminé !</h1>
          <div className="score-display" style={{ borderColor: message.color }}>
            <span className="score-number" style={{ color: message.color }}>
              {score}/{total}
            </span>
            <span className="score-percentage">{percentage}%</span>
          </div>
          <p className="score-message" style={{ color: message.color }}>
            {message.text}
          </p>
        </div>

        {/* Détail des réponses */}
        <div className="answers-detail">
          <h2 className="detail-title">Détail de vos réponses</h2>

          {questions.map((question, index) => {
            const userAnswer = userAnswers[index];
            const isCorrect = userAnswer === question.correctAnswer;

            return (
              <div
                key={question.id}
                className={`answer-item ${isCorrect ? 'correct' : 'incorrect'}`}
              >
                <div className="answer-header">
                  <span className="answer-icon">
                    {isCorrect ? '✓' : '✗'}
                  </span>
                  <span className="question-number">Question {index + 1}</span>
                </div>

                <div className="answer-content">
                  <p className="question-text">{question.question}</p>

                  <div className="answer-info">
                    <p className={`user-answer ${isCorrect ? 'correct-answer' : 'wrong-answer'}`}>
                      <strong>Votre réponse :</strong> {userAnswer}
                    </p>

                    {!isCorrect && (
                      <p className="correct-answer-display">
                        <strong>Bonne réponse :</strong> {question.correctAnswer}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Boutons d'action */}
        <div className="results-actions">
          <button className="btn-restart" onClick={onRestart}>
            🔄 Recommencer le quiz
          </button>
          <button className="btn-home" onClick={() => navigate('/')}>
            🏠 Retour à l'accueil
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuizResults;
