import axios from "axios";

const OMDB_API_KEY = "9a2a5ef6"; // your OMDb API key
const OMDB_URL = "https://www.omdbapi.com/";

/**
 * Search movies by title
 * @param {string} query - Movie search query
 * @returns {Promise<Array>} Array of movie objects
 */
export const searchMovies = async (query) => {
  try {
    const response = await axios.get(
      `${OMDB_URL}?apikey=${OMDB_API_KEY}&s=${encodeURIComponent(query)}`
    );

    if (response.data.Response === "True") {
      return response.data.Search; // Array of movies
    } else {
      throw new Error(response.data.Error || "Movie not found");
    }
  } catch (error) {
    console.error("Error searching movies:", error.message);
    throw error;
  }
};

/**
 * Fetch full details for a specific movie
 * @param {string} title - Movie title
 * @returns {Promise<Object>} Full movie details
 */
export const fetchMovieDetails = async (title) => {
  try {
    const response = await axios.get(
      `${OMDB_URL}?apikey=${OMDB_API_KEY}&t=${encodeURIComponent(title)}`
    );

    if (response.data.Response === "True") {
      return response.data; // Full movie object
    } else {
      throw new Error(response.data.Error || "Movie details not found");
    }
  } catch (error) {
    console.error("Error fetching movie details:", error.message);
    throw error;
  }
};

/**
 * Fetch trending movies (simulated)
 * @returns {Promise<Array>} Array of trending movie objects
 */
export const fetchTrendingMovies = async () => {
  // OMDb doesn't provide trending, so we define some popular movies
  const trendingTitles = [
    "Inception",
    "The Dark Knight",
    "Avengers: Endgame",
    "Titanic",
    "Interstellar",
    "Joker",
  ];

  try {
    const promises = trendingTitles.map((title) => fetchMovieDetails(title));
    const results = await Promise.all(promises);
    return results; // Array of movie objects
  } catch (error) {
    console.error("Error fetching trending movies:", error.message);
    throw error;
  }
};
