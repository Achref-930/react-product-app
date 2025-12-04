// Import React library
import React from 'react';
// Import the product data object from product.js
import product from './product';

/**
 * Name Component
 * Displays the product name as a heading
 * @returns {JSX.Element} Product name wrapped in an h2 element
 */
function Name() {
  return (
    // Display the product name with custom styling class
    <h2 className="product-name">{product.name}</h2>
  );
}

// Export the Name component for use in App.js
export default Name;
