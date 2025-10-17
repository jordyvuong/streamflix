
/**
 * Composant Hero - Section vedette avec film mis en avant
 * @param {object} movie - Film à afficher en vedette
 */
function Hero({ movie }) {
  const { title, image, year, duration, rating, stars, genres, description } = movie;

  return (
    <section className="hero" role="banner">
      <div
        className="hero-background"
        style={{ backgroundImage: `url(${image})` }}
      ></div>
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1 id="hero-title">{title}</h1>

        <div className="hero-metadata">
          <span className="year">{year}</span>
          <span className="duration">{duration}</span>
          <div className="rating">
            <span className="stars" aria-hidden="true">{stars}</span>
            <span className="score">{rating}/5</span>
          </div>
          <div className="genres">
            {genres.map((genre, index) => (
              <span key={index} className="genre">{genre}</span>
            ))}
          </div>
        </div>

        <p className="hero-description">{description}</p>

        <div className="hero-actions">
          <button className="btn-primary">
            <span>▶</span> Lecture
          </button>
          <button className="btn-secondary">
            <span>ℹ</span> Plus d'infos
          </button>
          <button className="btn-add-list">
            <span>+</span> Ma Liste
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
