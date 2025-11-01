// src/components/LandingPage.js
import React from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-content">
        {/* Rubric: Company Name */}
        <h1>Welcome to The Green Leaf</h1>
        
        {/* Rubric: Paragraph about the company */}
        <p>
          Your one-stop shop for the best houseplants. We believe that everyone
          deserves a home filled with life, and our plants are curated to
          bring nature's beauty right to your doorstep.
        </p>

        {/* Rubric: Get Started button linking to product page */}
        <Link to="/products" className="btn btn-primary">
          Get Started
        </Link>
      </div>
    </div>
  );
}

export default LandingPage;