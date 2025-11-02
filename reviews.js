import axios from "axios";

const API_BASE = "http://localhost:5000";

// Helper to include token if needed
const authHeader = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

// Fetch all reviews
export const fetchAllReviews = async () => {
  try {
    const res = await axios.get(`${API_BASE}/reviews`);
    return res.data;
  } catch (err) {
    console.error("Error fetching all reviews:", err.message);
    throw err;
  }
};

// Fetch reviews for a specific movie
export const fetchMovieReviews = async (movieId) => {
  try {
    const res = await axios.get(`${API_BASE}/reviews/movie/${movieId}`);
    return res.data;
  } catch (err) {
    console.error(`Error fetching reviews for movie ${movieId}:`, err.message);
    throw err;
  }
};

// Fetch reviews created by the logged-in user
export const fetchMyReviews = async (token) => {
  try {
    const res = await axios.get(`${API_BASE}/my-reviews`, authHeader(token));
    return res.data;
  } catch (err) {
    console.error("Error fetching my reviews:", err.message);
    throw err;
  }
};

// Create a new review
export const createReview = async (review, token) => {
  try {
    const res = await axios.post(`${API_BASE}/reviews`, review, authHeader(token));
    return res.data;
  } catch (err) {
    console.error("Error creating review:", err.message);
    throw err;
  }
};

// Update an existing review
export const updateReview = async (id, review, token) => {
  try {
    const res = await axios.put(`${API_BASE}/reviews/${id}`, review, authHeader(token));
    return res.data;
  } catch (err) {
    console.error(`Error updating review ${id}:`, err.message);
    throw err;
  }
};

// Delete a review
export const deleteReview = async (id, token) => {
  try {
    const res = await axios.delete(`${API_BASE}/reviews/${id}`, authHeader(token));
    return res.data;
  } catch (err) {
    console.error(`Error deleting review ${id}:`, err.message);
    throw err;
  }
};

// Fetch user profile
export const fetchProfile = async (token) => {
  try {
    const res = await axios.get(`${API_BASE}/user/profile`, authHeader(token));
    return res.data;
  } catch (err) {
    console.error("Error fetching profile:", err.message);
    throw err;
  }
};
