
/**
 * Composant QuizStart - Écran d'accueil du quiz
 * Affiche le titre, la description et le bouton pour commencer
 * @param {function} onStart - Callback appelé au clic sur "Commencer"
 */
function QuizStart({ onStart }) {
  return (
    <div className="quiz-start-container">
      <div className="quiz-start-content">
        <h1 className="quiz-title">
          Quiz Cinéma - Testez vos connaissances !
        </h1>

        <h2 className="quiz-subtitle">
          10 questions sur l'univers du cinéma
        </h2>

        <p className="quiz-description">
          Vous pensez tout savoir sur le 7ème art ? Découvrez si vous êtes un véritable cinéphile
          en répondant à ces 10 questions sur les films cultes, les réalisateurs légendaires
          et l'univers du cinéma.
        </p>

        <div className="quiz-features">
          <div className="feature-item">
            <span className="feature-icon">🎬</span>
            <span className="feature-text">10 questions variées</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">⏱️</span>
            <span className="feature-text">Pas de limite de temps</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🏆</span>
            <span className="feature-text">Résultats détaillés</span>
          </div>
        </div>

        <button
          className="btn-start-quiz"
          onClick={onStart}
        >
          Commencer le quiz
        </button>
      </div>
    </div>
  );
}

export default QuizStart;
