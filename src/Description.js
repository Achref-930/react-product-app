// Import React library
import React from 'react';
// Import the product data object from product.js
import product from './product';

/**
 * Description Component
 * Displays the detailed product description
 * @returns {JSX.Element} Product description wrapped in a paragraph element
 */
function Description() {
  return (
    // Display the product description with custom styling class
    <p className="product-description">{product.description}</p>
  );
}

// Export the Description component for use in App.js
export default Description;
