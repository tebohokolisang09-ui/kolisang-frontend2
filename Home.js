import { useState, useEffect } from "react";
import {
  searchMovies,
  fetchTrendingMovies,
  fetchMovieDetails,
} from "../api/movies";
import {
  fetchMovieReviews,
  createReview,
  updateReview,
  deleteReview,
} from "../api/reviews";
import { getAuth } from "firebase/auth";

function Home() {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReviewText, setNewReviewText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [userToken, setUserToken] = useState("");

  const auth = getAuth();

  // Get current user token
  const fetchUserToken = async () => {
    const user = auth.currentUser;
    if (user) {
      const token = await user.getIdToken();
      setUserToken(token);
    } else {
      setUserToken("");
    }
  };

  useEffect(() => {
    fetchUserToken();
  }, [auth.currentUser]);

  // Load trending movies
  useEffect(() => {
    const loadTrending = async () => {
      setLoading(true);
      try {
        const results = await fetchTrendingMovies();
        setTrendingMovies(results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadTrending();
  }, []);

  // Search movies
  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    try {
      const results = await searchMovies(query);
      setSearchResults(results);
    } catch (err) {
      setSearchResults([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Show movie details + fetch reviews
  const showMovieDetails = async (title) => {
    setLoading(true);
    setError("");
    try {
      const details = await fetchMovieDetails(title);
      setSelectedMovie(details);

      // Fetch reviews from backend
      const movieReviews = await fetchMovieReviews(details.imdbID);
      setReviews(movieReviews);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Create review
  const handleCreateReview = async () => {
    if (!newReviewText.trim() || !userToken) return;

    try {
      await createReview(
        { movieId: selectedMovie.imdbID, text: newReviewText },
        userToken
      );
      setNewReviewText("");
      const updatedReviews = await fetchMovieReviews(selectedMovie.imdbID);
      setReviews(updatedReviews);
    } catch (err) {
      setError(err.message);
    }
  };

  // Delete review
  const handleDeleteReview = async (reviewId) => {
    try {
      await deleteReview(reviewId, userToken);
      setReviews(reviews.filter((r) => r.id !== reviewId));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Movie Review App</h1>

      {/* Search */}
      <div className="flex mb-6 gap-2">
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="border p-2 rounded flex-grow"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </div>

      {error && <p className="text-red-500 mb-4">{error}</p>}
      {loading && <p className="text-gray-500 mb-4">Loading...</p>}

      {/* Movie Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {(searchResults.length > 0 ? searchResults : trendingMovies).map(
          (movie) => (
            <div
              key={movie.imdbID}
              className="border rounded overflow-hidden cursor-pointer hover:shadow-lg"
              onClick={() => showMovieDetails(movie.Title)}
            >
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300x450?text=No+Image"
                }
                alt={movie.Title}
                className="w-full h-64 object-cover"
              />
              <div className="p-2">
                <h2 className="font-semibold text-lg">{movie.Title}</h2>
                <p className="text-gray-600">{movie.Year}</p>
              </div>
            </div>
          )
        )}
      </div>

      {/* Movie Details Modal */}
      {selectedMovie && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 overflow-auto">
          <div className="bg-white rounded p-6 w-11/12 max-w-4xl relative">
            <button
              onClick={() => setSelectedMovie(null)}
              className="absolute top-2 right-2 text-xl font-bold"
            >
              &times;
            </button>

            <div className="flex flex-col md:flex-row gap-4">
              <img
                src={
                  selectedMovie.Poster !== "N/A"
                    ? selectedMovie.Poster
                    : "https://via.placeholder.com/300x450?text=No+Image"
                }
                alt={selectedMovie.Title}
                className="w-full md:w-1/3 object-cover rounded"
              />
              <div className="md:flex-1">
                <h2 className="text-2xl font-bold mb-2">{selectedMovie.Title}</h2>
                <p className="mb-1">
                  <span className="font-semibold">Year:</span> {selectedMovie.Year}
                </p>
                <p className="mb-1">
                  <span className="font-semibold">Genre:</span> {selectedMovie.Genre}
                </p>
                <p className="mb-1">
                  <span className="font-semibold">Director:</span> {selectedMovie.Director}
                </p>
                <p className="mb-1">
                  <span className="font-semibold">Actors:</span> {selectedMovie.Actors}
                </p>
                <p className="mt-2 mb-4">{selectedMovie.Plot}</p>

                {/* Reviews Section */}
                <h3 className="text-xl font-semibold mb-2">Reviews</h3>
                <div className="max-h-64 overflow-y-auto mb-2">
                  {reviews.length === 0 && <p>No reviews yet.</p>}
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="border p-2 mb-2 rounded flex justify-between items-start"
                    >
                      <div>
                        <p className="font-semibold">{rev.user}</p>
                        <p>{rev.text}</p>
                      </div>
                      {userToken && rev.userId === auth.currentUser?.uid && (
                        <button
                          onClick={() => handleDeleteReview(rev.id)}
                          className="text-red-500 font-bold"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Create Review */}
                {userToken && (
                  <div className="mt-2">
                    <textarea
                      className="w-full border p-2 rounded mb-2"
                      placeholder="Write your review..."
                      value={newReviewText}
                      onChange={(e) => setNewReviewText(e.target.value)}
                    />
                    <button
                      onClick={handleCreateReview}
                      className="bg-green-600 text-white px-4 py-2 rounded"
                    >
                      Submit Review
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
