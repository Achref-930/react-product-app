// Import React library
import React, { useState } from 'react';
// Import Bootstrap components for styling (Card and Container)
import { Card, Container } from 'react-bootstrap';
// Import all custom product components
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';
import Rating from './Rating';
import Stock from './Stock';
import Features from './Features';
import ProductVariants from './ProductVariants';
import SocialShare from './SocialShare';
import Header from './Header';
import Footer from './Footer';
import RelatedProducts from './RelatedProducts';
// Import product data
import product from './product';
// Import cart context hook
import { useCart } from './CartContext';
// Import custom CSS styles
import './App.css';

// Set your first name here, or leave it empty to display "Hello, there!"
// This variable controls the greeting message and image display
const firstName = "Alex";

/**
 * App Component - Root component of the application
 * Creates a complete e-commerce website with header, product detail, related products, and footer
 * Includes conditional greeting message and user avatar display
 * @returns {JSX.Element} Complete application layout
 */
function App() {
  // Cart functionality
  const { addToCart } = useCart();
  
  // State for selected product variants
  const [selectedVariants, setSelectedVariants] = useState({
    color: product.colors?.[0] || null,
    size: product.sizes?.[0] || null
  });

  // Handle variant changes from ProductVariants component
  const handleVariantChange = (variants) => {
    setSelectedVariants(variants);
  };

  // Handle add to cart button click
  const handleAddToCart = () => {
    // Check if product is in stock
    if (product.stock === 0) {
      alert('Sorry, this product is currently out of stock!');
      return;
    }

    // Add to cart with selected variants
    addToCart(product, selectedVariants.color, selectedVariants.size);
    
    // Show success message with details
    const variantInfo = [];
    if (selectedVariants.color) variantInfo.push(`Color: ${selectedVariants.color}`);
    if (selectedVariants.size) variantInfo.push(`Size: ${selectedVariants.size}`);
    
    alert(
      `✅ Added to cart!\n\n${product.name}\n${product.price}\n${variantInfo.join(', ')}`
    );
  };

  return (
    <>
      {/* Site Header with Navigation */}
      <Header />
      
      <div className="App">
        {/* Bootstrap Container for responsive layout with padding */}
        <Container className="py-5">
          <div className="card-wrapper">
            {/* React Bootstrap Card component with shadow effect */}
            <Card className="product-card shadow-lg">
              <Card.Body className="p-0">
                {/* Product image section */}
                <div className="image-container">
                  <Image />
                </div>
                {/* Product details section containing all product info components */}
                <div className="card-content p-4">
                  <Name />         {/* Display product name */}
                  <Rating />       {/* Display star rating and review count */}
                  <div className="price-stock-row">
                    <Price />        {/* Display product price */}
                    <Stock />        {/* Display stock availability */}
                  </div>
                  <Description /> {/* Display product description */}
                  <Features />     {/* Display key product features */}
                  <ProductVariants onVariantChange={handleVariantChange} /> {/* Display color and size options */}
                  {/* Call to action button */}
                  <button 
                    className="buy-button" 
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                  >
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                  <SocialShare />  {/* Display social media share buttons */}
                </div>
              </Card.Body>
            </Card>
            
            {/* Greeting section below the card */}
            <div className="greeting-section mt-4 text-center">
              {/* Conditional greeting: shows name if provided, otherwise "Hello, there!" */}
              <h3 className="greeting-text">
                {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
              </h3>
              {/* Conditional rendering: only display avatar image if firstName is provided */}
              {firstName && (
                <div className="user-avatar mt-3">
                  <img 
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop" 
                    alt="User Avatar" 
                    className="rounded-circle shadow"  // Bootstrap classes for circular shape and shadow
                  />
                </div>
              )}
            </div>
          </div>

          {/* Related Products Section */}
          <div id="related-products">
            <RelatedProducts excludeId={1} />
          </div>
        </Container>
      </div>

      {/* Site Footer */}
      <Footer />
    </>
  );
}

// Export the App component as the root component
export default App;
