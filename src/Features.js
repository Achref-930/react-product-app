// Import React library
import React from 'react';
// Import the product data object from product.js
import product from './product';

/**
 * Features Component
 * Displays a list of key product features with checkmark icons
 * @returns {JSX.Element} Product features list
 */
function Features() {
  return (
    <div className="features-section">
      <h5 className="features-title">Key Features</h5>
      <ul className="features-list">
        {/* Map through the features array and display each feature */}
        {product.features && product.features.map((feature, index) => (
          <li key={index} className="feature-item">
            <span className="feature-icon">✓</span>
            <span className="feature-text">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Export the Features component for use in App.js
export default Features;
