
/**
 * Composant MovieCard - Carte de film réutilisable
 * @param {object} movie - Données du film (title, image, year, duration, rating, genres, badge)
 */
function MovieCard({ movie }) {
  const { title, image, year, duration, rating, genres, badge } = movie;

  return (
    <article className="card bg-transparent border-0 movie-card h-100">
      <div className="card-img-top movie-poster position-relative">
        <img
          src={image}
          alt={`Affiche du film ${title}`}
          loading="lazy"
          className="img-fluid rounded"
        />
        {badge && (
          <div className="position-absolute top-0 end-0 m-2">
            <span className={`badge bg-${badge.color} ${badge.color === 'warning' ? 'text-dark' : ''}`}>
              {badge.text}
            </span>
          </div>
        )}
      </div>

      <div className="card-body movie-info px-0">
        <h3 className="card-title h5 text-white">{title}</h3>

        <div className="movie-metadata d-flex flex-wrap align-items-center gap-2 mb-2">
          <span className="badge bg-secondary">{year}</span>
          <span className="badge bg-secondary">{duration}</span>
          <div className="rating d-flex align-items-center gap-1">
            <span className="text-warning">★</span>
            <span className="score text-white fw-bold">{rating}/5</span>
          </div>
        </div>

        <div className="genres">
          {genres.map((genre, index) => (
            <span key={index} className="badge bg-primary me-1">
              {genre}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
