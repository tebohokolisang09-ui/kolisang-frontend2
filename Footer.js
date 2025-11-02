import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        
        {/* Left: Copyright */}
        <div className="mb-2 mb-md-0">
          <p className="mb-0">&copy; {new Date().getFullYear()} MovieReviews. All rights reserved.</p>
        </div>

        {/* Middle: Navigation Links */}
        <div className="mb-2 mb-md-0">
          <a href="/" className="text-light me-3 text-decoration-none">Home</a>
          <a href="/reviews" className="text-light me-3 text-decoration-none">All Reviews</a>
          <a href="/my-reviews" className="text-light me-3 text-decoration-none">My Reviews</a>
          <a href="/profile" className="text-light text-decoration-none">Profile</a>
        </div>

        {/* Right: Social Icons */}
        <div>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-light me-3">
            <i className="bi bi-facebook"></i>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-light me-3">
            <i className="bi bi-twitter"></i>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-light me-3">
            <i className="bi bi-instagram"></i>
          </a>
          <a href="mailto:contact@example.com" className="text-light">
            <i className="bi bi-envelope-fill"></i>
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
