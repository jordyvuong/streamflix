import { useState } from 'react';
import ProgressBar from './ProgressBar';

/**
 * Composant QuizQuestion - Interface d'affichage et de réponse aux questions
 * @param {object} question - Objet question avec id, question, options, correctAnswer
 * @param {number} currentIndex - Index de la question actuelle
 * @param {number} totalQuestions - Nombre total de questions
 * @param {function} onAnswer - Callback appelé quand l'utilisateur sélectionne une réponse
 * @param {function} onNext - Callback appelé pour passer à la question suivante
 * @param {boolean} isLastQuestion - Indique si c'est la dernière question
 */
function QuizQuestion({
  question,
  currentIndex,
  totalQuestions,
  onAnswer,
  onNext,
  isLastQuestion
}) {
  const [selectedOption, setSelectedOption] = useState(null);

  // Gère la sélection d'une réponse
  const handleOptionClick = (option) => {
    setSelectedOption(option);
    onAnswer(option);
  };

  // Gère le clic sur "Suivant" ou "Voir mes résultats"
  const handleNext = () => {
    setSelectedOption(null); // Reset pour la prochaine question
    onNext();
  };

  return (
    <div className="quiz-question-container">
      <div className="quiz-question-content">
        {/* Barre de progression */}
        <ProgressBar current={currentIndex} total={totalQuestions} />

        {/* Question */}
        <div className="question-wrapper">
          <h2 className="question-text">{question.question}</h2>
        </div>

        {/* Options de réponse */}
        <div className="options-grid">
          {question.options.map((option, index) => (
            <button
              key={index}
              className={`option-button ${
                selectedOption === option ? 'selected' : ''
              }`}
              onClick={() => handleOptionClick(option)}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="option-text">{option}</span>
            </button>
          ))}
        </div>

        {/* Bouton suivant */}
        <div className="navigation-buttons">
          <button
            className="btn-next"
            onClick={handleNext}
            disabled={!selectedOption}
          >
            {isLastQuestion ? 'Voir mes résultats 🏆' : 'Question suivante →'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuizQuestion;
