// Import React library
import React from 'react';
// Import the product data object from product.js
import product from './product';

/**
 * Image Component
 * Displays the product image with responsive styling
 * @returns {JSX.Element} Product image with alt text and styling
 */
function Image() {
  return (
    // Display product image with responsive width and object-fit properties
    <img 
      src={product.image}  // Image URL from product data
      alt={product.name}   // Alt text for accessibility
      className="product-image"  // CSS class for styling
      style={{ width: '100%', height: 'auto', objectFit: 'cover' }}  // Inline styles for responsiveness
    />
  );
}

// Export the Image component for use in App.js
export default Image;
