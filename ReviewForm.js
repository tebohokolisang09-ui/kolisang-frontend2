import React, { useState, useEffect } from "react";
import { createReview, updateReview } from "../api/reviews";

const ReviewForm = ({ user, movieId, movieTitle, existingReview = null, onSuccess }) => {
  const [rating, setRating] = useState(existingReview ? existingReview.rating : 5);
  const [text, setText] = useState(existingReview ? existingReview.text : "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getToken = async () => await user.getIdToken();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = await getToken();
      const reviewData = { rating, text, movieTitle, movieId };

      if (existingReview) {
        // Update review
        await updateReview(existingReview.id, reviewData, token);
      } else {
        // Create new review
        await createReview(reviewData, token);
      }

      setRating(5);
      setText("");
      if (onSuccess) onSuccess(); // Callback to refresh reviews
    } catch (err) {
      console.error("Error submitting review:", err);
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card my-3 p-3">
      <h5>{existingReview ? "Edit Your Review" : "Write a Review"}</h5>
      {error && <p className="text-danger">{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <label htmlFor="rating" className="form-label">Rating (1-5)</label>
          <input
            type="number"
            id="rating"
            className="form-control"
            value={rating}
            min={1}
            max={5}
            onChange={(e) => setRating(parseInt(e.target.value))}
            required
          />
        </div>
        <div className="mb-2">
          <label htmlFor="text" className="form-label">Review</label>
          <textarea
            id="text"
            className="form-control"
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {existingReview ? "Update Review" : "Submit Review"}
        </button>
      </form>
    </div>
  );
};

export default ReviewForm;
