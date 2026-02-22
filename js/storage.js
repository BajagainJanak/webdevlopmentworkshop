/**
 * Storage Module
 * Handles all LocalStorage operations for favorites
 * Module 3: Data Persistence with LocalStorage
 */

const storage = {
    /**
     * Get favorites from LocalStorage
     * Returns: Array of movie objects
     */
    getFavorites() {
        try {
            const data = localStorage.getItem(CONFIG.STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error('Error reading from LocalStorage:', error);
            return [];
        }
    },

    /**
     * Save favorites to LocalStorage
     * @param {Array} favorites - Array of movie objects
     */
    saveFavorites(favorites) {
        try {
            localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(favorites));
            return true;
        } catch (error) {
            console.error('Error saving to LocalStorage:', error);
            // Handle quota exceeded error
            if (error.name === 'QuotaExceededError') {
                alert('Storage limit reached! Please remove some favorites.');
            }
            return false;
        }
    },

    /**
     * Check if a movie is in favorites
     * @param {string} imdbID - IMDB ID to check
     */
    isFavorite(imdbID) {
        const favorites = this.getFavorites();
        return favorites.some(movie => movie.imdbID === imdbID);
    },

    /**
     * Add movie to favorites
     * @param {Object} movie - Movie object to add
     */
    addFavorite(movie) {
        const favorites = this.getFavorites();
        if (!this.isFavorite(movie.imdbID)) {
            favorites.push(movie);
            this.saveFavorites(favorites);
            return true;
        }
        return false;
    },

    /**
     * Remove movie from favorites
     * @param {string} imdbID - IMDB ID to remove
     */
    removeFavorite(imdbID) {
        let favorites = this.getFavorites();
        favorites = favorites.filter(movie => movie.imdbID !== imdbID);
        return this.saveFavorites(favorites);
    },

    /**
     * Toggle favorite status
     * @param {Object} movie - Movie object
     * @returns {boolean} - True if added, false if removed
     */
    toggleFavorite(movie) {
        if (this.isFavorite(movie.imdbID)) {
            this.removeFavorite(movie.imdbID);
            return false; // Removed
        } else {
            this.addFavorite(movie);
            return true; // Added
        }
    },

    /**
     * Get count of favorites
     */
    getFavoritesCount() {
        return this.getFavorites().length;
    }
};