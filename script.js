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


document.addEventListener('DOMContentLoaded', function() {
    console.log('🎬 StreamFlix JavaScript chargé !');

    // EXERCICE 1 : Afficher/masquer sections

    function initToggleSections() {
        // Sélectionner toutes les sections de films
        const sections = document.querySelectorAll('.movie-section');

        sections.forEach((section, index) => {
            // Créer le bouton toggle
            const toggleBtn = document.createElement('button');
            toggleBtn.textContent = 'Masquer';
            toggleBtn.className = 'btn btn-outline-light btn-sm mb-3 toggle-section-btn';

            // Insérer le bouton avant la section
            section.parentNode.insertBefore(toggleBtn, section);

            // Ajouter l'événement au clic
            toggleBtn.addEventListener('click', function() {
                // Toggle la visibilité de la section
                section.classList.toggle('hidden');

                // Changer le texte du bouton
                if (section.classList.contains('hidden')) {
                    this.textContent = 'Afficher';
                } else {
                    this.textContent = 'Masquer';
                }
            });
        });

    }

    // EXERCICE 2 : Compteur de films

    function initFilmCounter() {
        // Compter tous les articles (cartes de films)
        const filmCards = document.querySelectorAll('article.movie-card');
        const filmCount = filmCards.length;

        // Créer l'élément de compteur
        const counter = document.createElement('p');
        counter.className = 'text-center text-light mb-3';
        counter.innerHTML = `<strong>📊 Catalogue : ${filmCount} films disponibles</strong>`;

        // Ajouter dans le footer
        const footer = document.querySelector('footer');
        if (footer) {
            footer.insertBefore(counter, footer.firstChild);
        }

    }

    // EXERCICE 3 : Films vus

    function initWatchedFilms() {
        // Sélectionner toutes les cartes de films
        const filmCards = document.querySelectorAll('article.movie-card');

        filmCards.forEach(card => {
            // Ajouter un événement au clic sur chaque carte
            card.addEventListener('click', function(event) {
                // Empêcher le clic si on clique sur un lien ou un bouton
                if (event.target.tagName === 'A' || event.target.tagName === 'BUTTON') {
                    return;
                }

                // Toggle la classe "watched"
                this.classList.toggle('watched');

                // Log pour le debug
                const title = this.querySelector('h3')?.textContent || 'Film';
                if (this.classList.contains('watched')) {
                    console.log(`✓ ${title} marqué comme vu`);
                } else {
                    console.log(`○ ${title} marqué comme non vu`);
                }
            });

            // Ajouter un style cursor pointer
            card.style.cursor = 'pointer';
        });

    }

    // EXERCICE 4 : Recherche

    function initSearch() {
        // Créer un input de recherche dans le header
        const searchForm = document.querySelector('.search-form');
        const searchInput = document.querySelector('.search-input');

        if (!searchInput) {
            console.warn('Input de recherche non trouvé');
            return;
        }

        // Message "Aucun résultat"
        const noResultMsg = document.createElement('div');
        noResultMsg.className = 'alert alert-warning text-center mt-4';
        noResultMsg.style.display = 'none';
        noResultMsg.innerHTML = '<strong>🔍 Aucun film trouvé</strong> - Essayez un autre terme de recherche';

        // Insérer après le hero
        const hero = document.querySelector('.hero');
        if (hero && hero.nextSibling) {
            hero.parentNode.insertBefore(noResultMsg, hero.nextSibling);
        }

        // Événement sur l'input
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase().trim();
            const articles = document.querySelectorAll('article.movie-card');
            let visibleCount = 0;

            articles.forEach(article => {
                const title = article.querySelector('h3')?.textContent.toLowerCase() || '';

                if (searchTerm === '' || title.includes(searchTerm)) {
                    article.style.display = 'block';
                    visibleCount++;
                } else {
                    article.style.display = 'none';
                }
            });

            // Afficher/masquer le message "Aucun résultat"
            if (visibleCount === 0 && searchTerm !== '') {
                noResultMsg.style.display = 'block';
            } else {
                noResultMsg.style.display = 'none';
            }

            console.log(`🔍 Recherche: "${searchTerm}" - ${visibleCount} résultats`);
        });

    }

    // EXERCICE 5 : Modal

    function initModal() {
        // Créer la structure HTML de la modal
        const modalHTML = `
            <div id="modal" class="modal">
                <div class="modal-content">
                    <span class="close">&times;</span>
                    <div id="modal-body"></div>
                </div>
            </div>
        `;

        // Insérer la modal dans le body
        document.body.insertAdjacentHTML('beforeend', modalHTML);

        const modal = document.querySelector('#modal');
        const modalBody = document.querySelector('#modal-body');
        const closeBtn = document.querySelector('.close');

        // Fonction pour ouvrir la modal
        function openModal(title, content = '') {
            modalBody.innerHTML = `
                <h2 class="mb-3">${title}</h2>
                ${content ? `<p>${content}</p>` : '<p>Cliquez sur ce film pour plus d\'informations!</p>'}
            `;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Empêcher le scroll
        }

        // Fonction pour fermer la modal
        function closeModal() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Réactiver le scroll
        }

        // Événement sur le bouton fermer
        closeBtn.addEventListener('click', closeModal);

        // Fermer en cliquant en dehors de la modal
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeModal();
            }
        });

        // Fermer avec la touche Echap
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && modal.style.display === 'block') {
                closeModal();
            }
        });

        // Ajouter événement sur les cartes de films
        const filmCards = document.querySelectorAll('article.movie-card');
        filmCards.forEach(card => {
            // Créer un bouton "Plus d'infos"
            const infoBtn = document.createElement('button');
            infoBtn.className = 'btn btn-sm btn-primary mt-2 w-100';
            infoBtn.textContent = 'ℹ️ Plus d\'infos';

            const cardBody = card.querySelector('.card-body');
            if (cardBody) {
                cardBody.appendChild(infoBtn);
            }

            // Événement au clic sur le bouton
            infoBtn.addEventListener('click', function(event) {
                event.stopPropagation(); // Éviter le conflit avec l'exercice 3

                const title = card.querySelector('h3')?.textContent || 'Film';
                const badges = card.querySelectorAll('.badge');
                const genre = badges.length > 0 ? badges[badges.length - 1].textContent : 'N/A';

                const content = `
                    <p><strong>Genre :</strong> ${genre}</p>
                    <p><strong>État :</strong> ${card.classList.contains('watched') ? '✓ Déjà vu' : '○ Non vu'}</p>
                `;

                openModal(title, content);
            });
        });

    }

    // EXERCICE 6 : Changement de thème

    function initThemeSwitcher() {
        // Créer le bouton de changement de thème
        const themeBtn = document.createElement('button');
        themeBtn.className = 'btn btn-outline-light btn-sm theme-toggle';
        themeBtn.innerHTML = '🌙 Mode sombre';

        // Insérer dans le navbar
        const navbar = document.querySelector('.netflix-navbar nav');
        if (navbar) {
            const btnContainer = document.createElement('div');
            btnContainer.className = 'ms-3';
            btnContainer.appendChild(themeBtn);
            navbar.appendChild(btnContainer);
        }

        // Vérifier si un thème est sauvegardé
        const savedTheme = localStorage.getItem('streamflix-theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
            themeBtn.innerHTML = '☀️ Mode clair';
        }

        // Événement au clic
        themeBtn.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');

            // Changer le texte du bouton
            if (document.body.classList.contains('dark-theme')) {
                this.innerHTML = '☀️ Mode clair';
                localStorage.setItem('streamflix-theme', 'dark');
                console.log('🌙 Mode sombre activé');
            } else {
                this.innerHTML = '🌙 Mode sombre';
                localStorage.setItem('streamflix-theme', 'light');
                console.log('☀️ Mode clair activé');
            }
        });

    }

    try {
        initToggleSections(); 
        initFilmCounter();     
        initWatchedFilms();    
        initSearch();          
        initModal();          
        initThemeSwitcher();  

        console.log('Tous les exercices JavaScript sont initialisés');
    } catch (error) {
        console.error('Erreur lors de l\'initialisation:', error);
    }
});
