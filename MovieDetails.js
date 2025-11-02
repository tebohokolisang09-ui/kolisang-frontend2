import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMovieDetails } from "../api/movies";
import { fetchMovieReviews } from "../api/reviews";
import ReviewCard from "../components/ReviewCard";
import ReviewForm from "../components/ReviewForm";

const MovieDetails = ({ user }) => {
  const { movieId } = useParams();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadReviews = async () => {
    try {
      const { data } = await fetchMovieReviews(movieId);
      setReviews(data);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    }
  };

  useEffect(() => {
    const loadMovie = async () => {
      try {
        const movieData = await fetchMovieDetails(movieId);
        setMovie(movieData);
        await loadReviews();
      } catch (error) {
        console.error("Error loading movie:", error);
      } finally {
        setLoading(false);
      }
    };
    loadMovie();
  }, [movieId]);

  if (loading) return <div className="container mt-5">Loading...</div>;
  if (!movie) return <div className="container mt-5">Movie not found.</div>;

  return (
    <div className="container mt-4">
      <div className="row mb-4">
        <div className="col-md-4">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="img-fluid rounded shadow-sm"
          />
        </div>
        <div className="col-md-8">
          <h2>{movie.title}</h2>
          <p><strong>Release Date:</strong> {movie.release_date}</p>
          <p>{movie.overview}</p>
        </div>
      </div>

      {user && (
        <ReviewForm
          user={user}
          movieId={movie.id}
          movieTitle={movie.title}
          onSuccess={loadReviews}
        />
      )}

      <h3 className="mt-5">Reviews</h3>
      {reviews.length === 0 ? (
        <p>No reviews yet for this movie.</p>
      ) : (
        reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))
      )}
    </div>
  );
};

export default MovieDetails;
