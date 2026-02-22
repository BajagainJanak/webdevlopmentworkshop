/**
 * API Module
 * Handles all OMDB API communication
 * Module 2: Working with APIs and Asynchronous JavaScript
 */

const api = {
    /**
     * Search movies by title
     * @param {string} query - Movie title to search
     * @returns {Promise<Array>} - Array of movie results
     */
    async searchMovies(query) {
        try {
            // Construct API URL with parameters
            const url = new URL(CONFIG.BASE_URL);
            url.searchParams.append('apikey', CONFIG.API_KEY);
            url.searchParams.append('s', query);
            url.searchParams.append('type', 'movie');
       
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const data = await response.json();

            // OMDB returns Response: "False" when no results
            if (data.Response === 'False') {
                throw new Error(data.Error || 'No movies found');
            }

            return data.Search || [];
            
        } catch (error) {
            console.error('API Search Error:', error);
            throw error;
        }
    },

    /**
     * Get detailed movie information by IMDB ID
     * @param {string} imdbID - IMDB ID (e.g., tt3896198)
     * @returns {Promise<Object>} - Detailed movie object
     */
    async getMovieDetails(imdbID) {
        try {
            const url = new URL(CONFIG.BASE_URL);
            url.searchParams.append('apikey', CONFIG.API_KEY);
            url.searchParams.append('i', imdbID);
            url.searchParams.append('plot', 'full'); // Get full plot description

            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const data = await response.json();

            if (data.Response === 'False') {
                throw new Error(data.Error || 'Movie not found');
            }

            return data;
            
        } catch (error) {
            console.error('API Details Error:', error);
            throw error;
        }
    },

    /**
     * Search with error handling wrapper
     * Good for teaching try/catch patterns
     */
    async searchWithFallback(query) {
        try {
            return await this.searchMovies(query);
        } catch (error) {
            // Log to console for debugging
            console.warn('Search failed:', error.message);
            
            // Return empty array instead of throwing
            // UI layer will handle empty results
            return [];
        }
    }
};