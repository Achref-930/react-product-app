// Import React library
import React from 'react';
// Import the product data object from product.js
import product from './product';

/**
 * Rating Component
 * Displays star ratings and review count
 * @returns {JSX.Element} Star rating with review count
 */
function Rating() {
  // Generate star display based on rating
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(product.rating);
    const hasHalfStar = product.rating % 1 !== 0;
    
    // Add full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`full-${i}`} className="star filled">★</span>);
    }
    
    // Add half star if needed
    if (hasHalfStar) {
      stars.push(<span key="half" className="star half-filled">★</span>);
    }
    
    // Add empty stars to make 5 total
    const emptyStars = 5 - Math.ceil(product.rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">☆</span>);
    }
    
    return stars;
  };

  return (
    <div className="rating-section">
      <div className="stars">
        {renderStars()}
      </div>
      <span className="rating-text">
        {product.rating} ({product.reviews?.toLocaleString()} reviews)
      </span>
    </div>
  );
}

// Export the Rating component for use in App.js
export default Rating;
