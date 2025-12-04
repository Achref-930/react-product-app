// Import React library with useState hook
import React, { useState } from 'react';
// Import Bootstrap Card component
import { Card, Badge } from 'react-bootstrap';
// Import cart context hook
import { useCart } from './CartContext';

/**
 * ProductCard Component
 * Reusable card component for displaying product information
 * Used for related products and product grid
 * @param {Object} product - Product object with all details
 * @param {Function} onClick - Optional click handler
 * @returns {JSX.Element} Product card
 */
function ProductCard({ product, onClick }) {
  const [imageError, setImageError] = useState(false);
  const { addToCart } = useCart();

  // Handle add to cart
  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, product.colors?.[0], product.sizes?.[0]);
    
    // Show success feedback
    const button = e.target;
    const originalText = button.textContent;
    button.textContent = '✓ Added!';
    button.style.background = '#48bb78';
    
    setTimeout(() => {
      button.textContent = originalText;
      button.style.background = '';
    }, 1500);
  };

  // Generate star display based on rating
  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(product.rating);
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={`full-${i}`} className="star-small filled">★</span>);
    }
    
    const emptyStars = 5 - fullStars;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star-small empty">☆</span>);
    }
    
    return stars;
  };

  // Get stock badge variant
  const getStockBadge = () => {
    if (product.stock === 0) return { variant: 'danger', text: 'Out of Stock' };
    if (product.stock < 5) return { variant: 'warning', text: `Only ${product.stock} left` };
    return { variant: 'success', text: 'In Stock' };
  };

  const stockBadge = getStockBadge();

  return (
    <Card 
      className="product-card-mini shadow-sm h-100" 
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {/* Product image */}
      <div className="product-card-image-wrapper">
        <Card.Img 
          variant="top" 
          src={imageError ? 'https://via.placeholder.com/300x200?text=Product' : product.image}
          alt={product.name}
          className="product-card-image"
          onError={() => setImageError(true)}
        />
        {/* Stock badge overlay */}
        <Badge bg={stockBadge.variant} className="stock-badge-overlay">
          {stockBadge.text}
        </Badge>
      </div>
      
      <Card.Body className="d-flex flex-column">
        {/* Product name */}
        <Card.Title className="product-card-title">{product.name}</Card.Title>
        
        {/* Rating */}
        <div className="product-card-rating mb-2">
          <div className="stars-small">
            {renderStars()}
          </div>
          <span className="rating-count-small">({product.reviews})</span>
        </div>
        
        {/* Short description */}
        <Card.Text className="product-card-description">
          {product.description.substring(0, 80)}...
        </Card.Text>
        
        {/* Price and button */}
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center">
            <h4 className="product-card-price mb-0">{product.price}</h4>
            <button 
              className="btn-add-mini"
              onClick={handleAddToCart}
            >
              Add
            </button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

// Export the ProductCard component
export default ProductCard;
