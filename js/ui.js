/**
 * UI Module
 * Handles all DOM rendering and visual updates
 * Module 1 & 3: DOM Manipulation and Rendering
 */

const ui = {
    // Track current view state
    currentView: 'search',

    /**
     * Show/hide loading spinner
     */
    showLoader(show) {
        utils.toggleVisibility('loader', show);
    },

    /**
     * Display error message
     */
    showError(message) {
        const errorEl = utils.getById('errorMessage');
        if (errorEl) {
            errorEl.textContent = message;
            utils.toggleClass('errorMessage', 'hidden', false);
            
            // Auto-hide after 5 seconds
            setTimeout(() => this.hideError(), 5000);
        }
    },

    /**
     * Hide error message
     */
    hideError() {
        utils.toggleClass('errorMessage', 'hidden', true);
    },

    /**
     * Create a movie card element
     * @param {Object} movie - Movie data object
     * @param {boolean} isFav - Whether this movie is favorited
     */
    createMovieCard(movie, isFav = false) {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.onclick = () => app.showMovieDetails(movie.imdbID);

        const safeTitle = movie.Title.replace(/'/g, "\\'");

        card.innerHTML = `
            <img src="${movie.Poster}" 
                 alt="${movie.Title}" 
                 class="movie-poster"
                 onerror="this.src='${CONFIG.DEFAULT_POSTER}'">
            <button class="fav-btn ${isFav ? 'active' : ''}" 
                    onclick="event.stopPropagation(); app.handleFavoriteClick('${movie.imdbID}', '${safeTitle}', '${movie.Poster}', '${movie.Year}')"
                    title="${isFav ? 'Remove from favorites' : 'Add to favorites'}">
                ${isFav ? '❤️' : '🤍'}
            </button>
            <div class="movie-info">
                <div class="movie-title">${movie.Title}</div>
                <div class="movie-meta">
                    <span>${movie.Year}</span>
                    <span class="movie-type">${movie.Type}</span>
                </div>
            </div>
        `;

        return card;
    },

    /**
     * Render movies grid
     * @param {Array} movies - Array of movie objects
     * @param {string} containerId - ID of container element
     */
    renderMovies(movies, containerId = 'resultsArea') {
        const container = utils.getById(containerId);
        if (!container) return;

        if (!movies || movies.length === 0) {
            container.innerHTML = '<div class="message">No movies found. Try a different search term.</div>';
            return;
        }

        const grid = document.createElement('div');
        grid.className = 'movies-grid';

        movies.forEach(movie => {
            const formatted = utils.formatMovieData(movie);
            const isFav = storage.isFavorite(formatted.imdbID);
            const card = this.createMovieCard(formatted, isFav);
            grid.appendChild(card);
        });

        container.innerHTML = '';
        container.appendChild(grid);
    },

    /**
     * Render movie details modal
     * @param {Object} movie - Detailed movie object from API
     */
    renderModal(movie) {
        const modalBody = utils.getById('modalBody');
        const isFav = storage.isFavorite(movie.imdbID);

        modalBody.innerHTML = `
            <img src="${movie.Poster !== 'N/A' ? movie.Poster : CONFIG.DEFAULT_POSTER}" 
                 alt="${movie.Title}" 
                 class="modal-poster">
            <div class="modal-details">
                <h2 class="modal-title">${movie.Title}</h2>
                
                <div class="modal-meta">
                    <span class="meta-item rating">⭐ ${movie.imdbRating}/10</span>
                    <span class="meta-item">${movie.Year}</span>
                    <span class="meta-item">${movie.Runtime}</span>
                    <span class="meta-item">${movie.Rated}</span>
                </div>

                <div class="plot">${movie.Plot}</div>

                <div class="detail-row">
                    <div class="detail-label">Genre</div>
                    <div class="detail-value">${movie.Genre}</div>
                </div>

                <div class="detail-row">
                    <div class="detail-label">Director</div>
                    <div class="detail-value">${movie.Director}</div>
                </div>

                <div class="detail-row">
                    <div class="detail-label">Actors</div>
                    <div class="detail-value">${movie.Actors}</div>
                </div>

                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="app.handleModalFavorite()">
                        ${isFav ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
                    </button>
                    <button class="btn btn-secondary" onclick="app.closeModal()">
                        ← Back to Search
                    </button>
                </div>
            </div>
        `;
    },

    /**
     * Switch between views (search/favorites)
     */
    switchView(viewName) {
        const searchView = utils.getById('searchView');
        const favoritesView = utils.getById('favoritesView');
        const searchNav = utils.getById('searchNav');
        const favNav = utils.getById('favoritesNav');

        this.currentView = viewName;

        if (viewName === 'search') {
            searchView.style.display = 'block';
            favoritesView.style.display = 'none';
            searchNav.classList.add('active');
            favNav.classList.remove('active');
        } else {
            searchView.style.display = 'none';
            favoritesView.style.display = 'block';
            searchNav.classList.remove('active');
            favNav.classList.add('active');
            this.renderFavorites();
        }
    },

    /**
     * Render favorites grid
     */
    renderFavorites() {
        const favorites = storage.getFavorites();
        const grid = utils.getById('favoritesGrid');
        const emptyState = utils.getById('emptyFavorites');

        if (favorites.length === 0) {
            if (grid) grid.innerHTML = '';
            if (emptyState) emptyState.classList.remove('hidden');
            return;
        }

        if (emptyState) emptyState.classList.add('hidden');
        if (grid) {
            grid.innerHTML = '';
            favorites.forEach(movie => {
                const card = this.createMovieCard(movie, true);
                grid.appendChild(card);
            });
        }
    },

    /**
     * Update favorites count badge
     */
    updateFavCount() {
        const count = storage.getFavoritesCount();
        const badge = utils.getById('favCount');
        
        if (badge) {
            if (count > 0) {
                badge.textContent = count;
                badge.style.display = 'flex';
            } else {
                badge.style.display = 'none';
            }
        }
    },

    /**
     * Open modal
     */
    openModal() {
        const modal = utils.getById('movieModal');
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    },

    /**
     * Close modal
     */
    closeModal() {
        const modal = utils.getById('movieModal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
};