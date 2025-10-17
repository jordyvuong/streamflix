// Données des films pour StreamFlix

export const moviesData = {
  trending: [
    {
      id: 1,
      title: "The Dark Knight",
      image: "/images/films/darknight.webp",
      year: "2008",
      duration: "2h32",
      rating: 4.8,
      genres: ["Action", "Crime", "Drama"],
      badge: { text: "Populaire", color: "warning" }
    },
    {
      id: 2,
      title: "Interstellar",
      image: "/images/films/Interstellar_film_poster.jpg",
      year: "2014",
      duration: "2h49",
      rating: 4.7,
      genres: ["Sci-Fi", "Drama"],
      badge: { text: "Sci-Fi", color: "info" }
    },
    {
      id: 3,
      title: "Pulp Fiction",
      image: "/images/films/pulp_fiction.jpg",
      year: "1994",
      duration: "2h34",
      rating: 4.6,
      genres: ["Crime", "Drama"],
      badge: { text: "Classique", color: "danger" }
    }
  ],
  recommended: [
    {
      id: 4,
      title: "Inception",
      image: "/images/films/inception.webp",
      year: "2010",
      duration: "2h28",
      rating: 4.5,
      genres: ["Sci-Fi", "Thriller"],
      badge: { text: "Recommandé", color: "success" }
    },
    {
      id: 5,
      title: "The Matrix",
      image: "/images/films/matrix.jpeg",
      year: "1999",
      duration: "2h16",
      rating: 4.5,
      genres: ["Action", "Sci-Fi"],
      badge: { text: "Recommandé", color: "success" }
    },
    {
      id: 6,
      title: "Forrest Gump",
      image: "/images/films/forrest_gump.jpg",
      year: "1994",
      duration: "2h22",
      rating: 4.4,
      genres: ["Drama", "Romance"],
      badge: { text: "Recommandé", color: "success" }
    }
  ],
  newReleases: [
    {
      id: 7,
      title: "Interstellar",
      image: "/images/films/Interstellar_film_poster.jpg",
      year: "2014",
      duration: "2h49",
      rating: 4.7,
      genres: ["Sci-Fi", "Drama"],
      badge: { text: "Nouveau", color: "danger" }
    },
    {
      id: 8,
      title: "The Dark Knight",
      image: "/images/films/darknight.webp",
      year: "2008",
      duration: "2h32",
      rating: 4.8,
      genres: ["Action", "Crime", "Drama"],
      badge: { text: "Nouveau", color: "danger" }
    },
    {
      id: 9,
      title: "Inception",
      image: "/images/films/inception.webp",
      year: "2010",
      duration: "2h28",
      rating: 4.5,
      genres: ["Sci-Fi", "Thriller"],
      badge: { text: "Nouveau", color: "danger" }
    }
  ]
};

export const heroMovie = {
  title: "Inception",
  image: "/images/films/inception.webp",
  year: "2010",
  duration: "2h28",
  rating: 4.5,
  stars: "★★★★☆",
  genres: ["Sci-Fi", "Thriller"],
  description: "Un voleur qui s'infiltre dans les rêves des autres pour voler leurs secrets découvre qu'il doit réaliser l'impossible : planter une idée plutôt que de la voler."
};
