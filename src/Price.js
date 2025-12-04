// Import React library
import React from 'react';
// Import the product data object from product.js
import product from './product';

/**
 * Price Component
 * Displays the product price
 * @returns {JSX.Element} Product price wrapped in an h3 element
 */
function Price() {
  return (
    // Display the product price with custom styling class
    <h3 className="product-price">{product.price}</h3>
  );
}

// Export the Price component for use in App.js
export default Price;
