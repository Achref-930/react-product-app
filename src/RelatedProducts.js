// Import React library
import React from 'react';
// Import products data
import productsData from './productsData';
// Import ProductCard component
import ProductCard from './ProductCard';
// Import Bootstrap Row and Col for grid layout
import { Row, Col } from 'react-bootstrap';

/**
 * RelatedProducts Component
 * Displays a grid of related/similar products
 * @param {number} excludeId - ID of current product to exclude from related items
 * @returns {JSX.Element} Grid of related product cards
 */
function RelatedProducts({ excludeId = 1 }) {
  // Filter out the current product and get up to 3 related products
  const relatedProducts = productsData
    .filter(product => product.id !== excludeId)
    .slice(0, 3);

  return (
    <div className="related-products-section">
      <h3 className="related-title">You Might Also Like</h3>
      <Row className="g-4">
        {relatedProducts.map((product) => (
          <Col key={product.id} xs={12} md={6} lg={4}>
            <ProductCard 
              product={product}
              onClick={() => {
                // Scroll to top when product is clicked
                window.scrollTo({ top: 0, behavior: 'smooth' });
                // In a real app, this would navigate to the product detail page
                console.log('Navigate to product:', product.id);
              }}
            />
          </Col>
        ))}
      </Row>
    </div>
  );
}

// Export the RelatedProducts component
export default RelatedProducts;
