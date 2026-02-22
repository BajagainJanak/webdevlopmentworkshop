/**
 * Utilities Module
 * Helper functions for DOM manipulation and common tasks
 * Module 1: JavaScript Fundamentals and DOM Manipulation
 */

const utils = {
    /**
     * Get element by ID
     * Shortcut for document.getElementById
     */
    getById(id) {
        return document.getElementById(id);
    },

    /**
     * Show or hide an element
     */
    toggleVisibility(elementId, show) {
        const element = this.getById(elementId);
        if (element) {
            element.style.display = show ? 'block' : 'none';
        }
    },

    /**
     * Add or remove 'hidden' class
     */
    toggleClass(elementId, className, shouldAdd) {
        const element = this.getById(elementId);
        if (element) {
            if (shouldAdd) {
                element.classList.add(className);
            } else {
                element.classList.remove(className);
            }
        }
    },

    /**
     * Format movie data for display
     * Ensures consistent object structure
     */
    formatMovieData(movie) {
        return {
            imdbID: movie.imdbID,
            Title: movie.Title,
            Year: movie.Year,
            Poster: movie.Poster !== 'N/A' ? movie.Poster : CONFIG.DEFAULT_POSTER,
            Type: movie.Type || 'movie'
        };
    },

    /**
     * Debounce function for search input
     * Prevents too many API calls while typing
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};