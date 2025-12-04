// Import React library
import React from 'react';
// Import the product data object from product.js
import product from './product';
// Import Badge component from react-bootstrap
import { Badge } from 'react-bootstrap';

/**
 * Stock Component
 * Displays product availability status with color-coded badge
 * @returns {JSX.Element} Stock availability indicator
 */
function Stock() {
  // Determine badge variant based on stock quantity
  const getBadgeVariant = () => {
    if (product.stock === 0) return 'danger';
    if (product.stock < 5) return 'warning';
    return 'success';
  };

  // Generate stock message
  const getStockMessage = () => {
    if (product.stock === 0) return 'Out of Stock';
    if (product.stock < 5) return `Only ${product.stock} left in stock!`;
    return 'In Stock ✓';
  };

  return (
    <div className="stock-section">
      <Badge bg={getBadgeVariant()} className="stock-badge">
        {getStockMessage()}
      </Badge>
    </div>
  );
}

// Export the Stock component for use in App.js
export default Stock;
