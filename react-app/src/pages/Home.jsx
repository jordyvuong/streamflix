import { Link } from 'react-router-dom';
import Hero from '../components/common/Hero';
import MovieSection from '../components/common/MovieSection';
import { heroMovie, moviesData } from '../data/moviesData';

/**
 * Page Home - Page d'accueil de StreamFlix
 * Affiche le hero, les sections de films et le quiz promo
 */
function Home() {
  return (
    <div className="home-page">
      {/* Hero avec film vedette */}
      <Hero movie={heroMovie} />

      {/* Sections de films */}
      <div className="content-sections py-5">
        <div className="container">
          <MovieSection title="Tendances actuelles" movies={moviesData.trending} />
          <MovieSection title="Recommandés pour vous" movies={moviesData.recommended} />
          <MovieSection title="Nouveautés" movies={moviesData.newReleases} />
        </div>
      </div>

      {/* Quiz Promotion Section */}
      <section className="quiz-promo-section">
        <div className="container">
          <div className="promo-content">
            <h2 className="promo-title">Testez vos connaissances cinéma !</h2>
            <p className="promo-description">
              Vous pensez tout savoir sur le cinéma ? Découvrez si vous êtes un
              véritable cinéphile en répondant à notre quiz de 10 questions.
            </p>
            <div className="promo-features">
              <div className="feature">
                <span className="feature-icon">🎯</span>
                <span className="feature-text">10 questions variées</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🏆</span>
                <span className="feature-text">Résultats détaillés</span>
              </div>
              <div className="feature">
                <span className="feature-icon">⚡</span>
                <span className="feature-text">Gratuit et illimité</span>
              </div>
            </div>
            <Link to="/quiz" className="btn-promo">
              Lancer le Quiz →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
