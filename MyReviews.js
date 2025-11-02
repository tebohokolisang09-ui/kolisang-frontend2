import React, { useEffect, useState } from "react";
import { fetchMyReviews, deleteReview } from "../api/reviews";
import ReviewCard from "../components/ReviewCard";
import ReviewForm from "../components/ReviewForm";

const MyReviews = ({ user }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingReview, setEditingReview] = useState(null);

  const getToken = async () => await user.getIdToken();

  const loadReviews = async () => {
    setLoading(true);
    try {
      const token = await getToken();
      const { data } = await fetchMyReviews(token);
      setReviews(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) loadReviews();
  }, [user]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this review?")) return;
    try {
      const token = await getToken();
      await deleteReview(id, token);
      setReviews(reviews.filter((r) => r.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>My Reviews</h2>

      {editingReview && (
        <ReviewForm
          user={user}
          existingReview={editingReview}
          movieId={editingReview.movieId}
          movieTitle={editingReview.movieTitle}
          onSuccess={() => {
            setEditingReview(null);
            loadReviews();
          }}
        />
      )}

      {loading ? (
        <p>Loading...</p>
      ) : reviews.length === 0 ? (
        <p>You have not written any reviews yet.</p>
      ) : (
        reviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            onDelete={handleDelete}
            onEdit={setEditingReview}
          />
        ))
      )}
    </div>
  );
};

export default MyReviews;
