import React from "react";

const ReviewCard = ({ review, onDelete, onEdit }) => {
  const createdAt = review.createdAt ? new Date(review.createdAt).toLocaleString() : "";

  // Helper to display stars for rating
  const renderStars = (rating) => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
  };

  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{review.movieTitle}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{review.user}</h6>
        <p className="mb-1"><strong>Rating:</strong> {renderStars(review.rating)} ({review.rating}/5)</p>
        <p className="mb-2">{review.text}</p>
        {createdAt && <small className="text-muted">Reviewed on: {createdAt}</small>}
        <div className="mt-3">
          {onDelete && (
            <button 
              className="btn btn-sm btn-danger me-2"
              onClick={() => onDelete(review.id)}
            >
              Delete
            </button>
          )}
          {onEdit && (
            <button 
              className="btn btn-sm btn-primary"
              onClick={() => onEdit(review)}
            >
              Edit
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
