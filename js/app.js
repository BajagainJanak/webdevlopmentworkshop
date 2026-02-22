/**
 * Main Application Module
 * Coordinates all modules and handles user interactions
 * Module 4: Bringing it all together
 */

const app = {
    // State management
    currentSearch: [],
    currentMovie: null,

    /**
     * Initialize the application
     * Called when DOM is fully loaded
     */
    init() {
        this.setupEventListeners();
        ui.updateFavCount();
        console.log('🎬 CineSearch initialized successfully!');
        console.log('💡 Tip: Access app object in console to debug');
    },

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Search on Enter key
        const searchInput = utils.getById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleSearch();
                }
            });
        }

        // Close modal on outside click
        const modal = utils.getById('movieModal');
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target.id === 'movieModal') {
                    this.closeModal();
                }
            });
        }

        // Close modal on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    },

    /**
     * Handle search button click
     * Async function demonstrating API integration flow
     */
    async handleSearch() {
        const query = utils.getById('searchInput').value.trim();
        
        if (!query) {
            ui.showError('Please enter a movie title to search');
            return;
        }

        ui.showLoader(true);
        ui.hideError();

        try {
            // Call API module
            const results = await api.searchMovies(query);
            this.currentSearch = results;
            
            // Call UI module to render
            ui.renderMovies(results);
            
        } catch (error) {
            ui.showError(error.message);
            this.currentSearch = [];
        } finally {
            ui.showLoader(false);
        }
    },

    /**
     * Show movie details in modal
     */
    async showMovieDetails(imdbID) {
        ui.showLoader(true);

        try {
            const movie = await api.getMovieDetails(imdbID);
            this.currentMovie = movie;
            ui.renderModal(movie);
            ui.openModal();
        } catch (error) {
            ui.showError('Failed to load movie details');
            console.error(error);
        } finally {
            ui.showLoader(false);
        }
    },

    /**
     * Handle favorite button click on movie card
     */
    handleFavoriteClick(imdbID, title, poster, year) {
        const movie = utils.formatMovieData({ imdbID, Title: title, Poster: poster, Year: year });
        
        // Use storage module
        const wasAdded = storage.toggleFavorite(movie);
        
        // Update UI
        ui.updateFavCount();
        
        // Refresh current view
        if (ui.currentView === 'search' && this.currentSearch.length > 0) {
            ui.renderMovies(this.currentSearch);
        } else if (ui.currentView === 'favorites') {
            ui.renderFavorites();
        }

        // Optional: Show notification (can be enhanced)
        console.log(wasAdded ? 'Added to favorites' : 'Removed from favorites');
    },

    /**
     * Handle favorite toggle from modal
     */
    handleModalFavorite() {
        if (!this.currentMovie) return;

        const movie = utils.formatMovieData(this.currentMovie);
        storage.toggleFavorite(movie);
        
        ui.updateFavCount();
        ui.renderModal(this.currentMovie); // Re-render modal to update button
        
        // Refresh background view
        if (ui.currentView === 'search' && this.currentSearch.length > 0) {
            ui.renderMovies(this.currentSearch);
        } else if (ui.currentView === 'favorites') {
            ui.renderFavorites();
        }
    },

    /**
     * Close modal - delegates to UI module
     */
    closeModal() {
        ui.closeModal();
        this.currentMovie = null;
    },

    /**
     * Switch view - delegates to UI module
     */
    switchView(viewName) {
        ui.switchView(viewName);
    }
};

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

// Expose to global scope for debugging
window.app = app;
window.utils = utils;
window.storage = storage;
window.api = api;
window.ui = ui;