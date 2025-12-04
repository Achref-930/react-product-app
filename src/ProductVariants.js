// Import React library with useState hook for managing selection
import React, { useState, useEffect } from 'react';
// Import the product data object from product.js
import product from './product';

/**
 * ProductVariants Component
 * Allows users to select product color and size options
 * @param {Function} onVariantChange - Callback when variant selection changes
 * @returns {JSX.Element} Color and size selector buttons
 */
function ProductVariants({ onVariantChange }) {
  // State to track selected color and size
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || null);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || null);

  // Notify parent component when selection changes
  useEffect(() => {
    if (onVariantChange) {
      onVariantChange({ color: selectedColor, size: selectedSize });
    }
  }, [selectedColor, selectedSize, onVariantChange]);

  return (
    <div className="variants-section">
      {/* Color selector */}
      {product.colors && product.colors.length > 0 && (
        <div className="variant-group">
          <label className="variant-label">Color:</label>
          <div className="variant-buttons">
            {product.colors.map((color, index) => (
              <button
                key={index}
                className={`variant-btn color-btn ${selectedColor === color ? 'active' : ''}`}
                onClick={() => setSelectedColor(color)}
                title={color}
              >
                {color}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Size selector */}
      {product.sizes && product.sizes.length > 0 && (
        <div className="variant-group">
          <label className="variant-label">Size:</label>
          <div className="variant-buttons">
            {product.sizes.map((size, index) => (
              <button
                key={index}
                className={`variant-btn size-btn ${selectedSize === size ? 'active' : ''}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Export the ProductVariants component for use in App.js
export default ProductVariants;
