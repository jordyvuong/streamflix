import MovieCard from './MovieCard';

/**
 * Composant MovieSection - Section de films avec titre
 * @param {string} title - Titre de la section
 * @param {array} movies - Tableau de films à afficher
 */
function MovieSection({ title, movies }) {
  return (
    <section className="movie-section mb-5">
      <h2 className="h2 mb-4 text-white section-title">{title}</h2>

      <div className="row g-4">
        {movies.map((movie) => (
          <div key={movie.id} className="col-xl-4 col-lg-6 col-md-6 col-sm-12">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default MovieSection;
