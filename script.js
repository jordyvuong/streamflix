// Fonctions utilitaires
function showError(message) {
    console.error(message);
    alert(message);
}

function displayMovieInfo(movie) {
    console.log('Informations du film:', movie);
    console.log('Titre:', movie.title);
    console.log('Description:', movie.overview);
    console.log('Note:', movie.vote_average);
    console.log('Date de sortie:', movie.release_date);
}

// Configuration globale d'Axios
const API_KEY = '08a341931ab5f5dcee467baeb4a68c76';
axios.defaults.baseURL = 'https://api.themoviedb.org/3';
axios.defaults.params = {
    api_key: API_KEY,
    language: 'fr-FR'
};

async function getMovieWithAxios(movieId) {
    try {
        const response = await axios.get(`/movie/${movieId}`);
        const movie = response.data;
        displayMovieInfo(movie);

        return movie;

    } catch (error) {
        console.error('Erreur Axios:', error.response?.data || error.message);

        if (error.response) {
            showError(`Erreur ${error.response.status}: ${error.response.statusText}`);
        } else if (error.request) {
            showError('Problème de connexion réseau');
        } else {
            showError(`Erreur: ${error.message}`);
        }
    }
}

// Utilisation
getMovieWithAxios(27205);