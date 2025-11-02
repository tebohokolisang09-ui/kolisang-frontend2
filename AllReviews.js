import React, { useEffect, useState } from "react";
import { fetchAllReviews } from "../api/reviews";
import ReviewCard from "../components/ReviewCard";

const AllReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReviews = async () => {
      try {
        const { data } = await fetchAllReviews();
        setReviews(data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      } finally {
        setLoading(false);
      }
    };
    loadReviews();
  }, []);

  if (loading) return <div className="container mt-5">Loading reviews...</div>;

  return (
    <div className="container mt-4">
      <h2>All Reviews</h2>
      {reviews.length === 0 ? (
        <p>No reviews available.</p>
      ) : (
        reviews.map((review) => <ReviewCard key={review.id} review={review} />)
      )}
    </div>
  );
};

export default AllReviews;
