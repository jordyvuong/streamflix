import { useState } from 'react';
import QuizStart from '../components/quiz/QuizStart';
import QuizQuestion from '../components/quiz/QuizQuestion';
import QuizResults from '../components/quiz/QuizResults';
import quizQuestions from '../data/quizQuestions';

/**
 * Page Quiz - Orchestration complète du quiz
 * Gère les 3 états: start, quiz, results
 * Utilise useState pour gérer l'état global du quiz
 */
function Quiz() {
  // État du quiz: 'start', 'quiz', ou 'results'
  const [quizState, setQuizState] = useState('start');

  // Index de la question actuelle (0-based)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Tableau des réponses de l'utilisateur
  const [userAnswers, setUserAnswers] = useState([]);

  // Réponse temporaire pour la question actuelle
  const [currentAnswer, setCurrentAnswer] = useState(null);

  /**
   * Démarre le quiz - Passe de l'écran d'accueil aux questions
   */
  const startQuiz = () => {
    setQuizState('quiz');
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setCurrentAnswer(null);
  };

  /**
   * Enregistre la réponse sélectionnée pour la question actuelle
   * @param {string} answer - Réponse sélectionnée
   */
  const handleAnswer = (answer) => {
    setCurrentAnswer(answer);
  };

  /**
   * Passe à la question suivante ou aux résultats si c'est la dernière
   */
  const handleNextQuestion = () => {
    // Enregistrer la réponse actuelle
    const updatedAnswers = [...userAnswers, currentAnswer];
    setUserAnswers(updatedAnswers);

    // Vérifier si c'est la dernière question
    if (currentQuestionIndex + 1 < quizQuestions.length) {
      // Passer à la question suivante
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setCurrentAnswer(null);
    } else {
      // Quiz terminé, afficher les résultats
      setQuizState('results');
    }
  };

  /**
   * Recommence le quiz depuis le début
   */
  const restartQuiz = () => {
    setQuizState('start');
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setCurrentAnswer(null);
  };

  /**
   * Calcule le score final (nombre de bonnes réponses)
   */
  const calculateScore = () => {
    return userAnswers.filter(
      (answer, index) => answer === quizQuestions[index].correctAnswer
    ).length;
  };

  // Rendu conditionnel selon l'état du quiz
  return (
    <div className="quiz-page">
      {quizState === 'start' && (
        <QuizStart onStart={startQuiz} />
      )}

      {quizState === 'quiz' && (
        <QuizQuestion
          question={quizQuestions[currentQuestionIndex]}
          currentIndex={currentQuestionIndex}
          totalQuestions={quizQuestions.length}
          onAnswer={handleAnswer}
          onNext={handleNextQuestion}
          isLastQuestion={currentQuestionIndex === quizQuestions.length - 1}
        />
      )}

      {quizState === 'results' && (
        <QuizResults
          score={calculateScore()}
          total={quizQuestions.length}
          questions={quizQuestions}
          userAnswers={userAnswers}
          onRestart={restartQuiz}
        />
      )}
    </div>
  );
}

export default Quiz;
