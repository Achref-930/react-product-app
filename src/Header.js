// Import React library
import React from 'react';
// Import Bootstrap Navbar components
import { Navbar, Container, Nav } from 'react-bootstrap';
// Import cart context hook
import { useCart } from './CartContext';

/**
 * Header Component
 * Site navigation bar with logo, menu items, and dynamic cart badge
 * @returns {JSX.Element} Navigation header
 */
function Header() {
  // Get cart count from context
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="site-header shadow-sm">
      <Container>
        {/* Brand/Logo */}
        <Navbar.Brand 
          href="#home" 
          className="brand-logo"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="logo-icon">🎧</span>
          <span className="logo-text">TechStore</span>
        </Navbar.Brand>
        
        {/* Mobile toggle button */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        {/* Navigation links */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link 
              href="#home" 
              className="nav-link-custom"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Home
            </Nav.Link>
            <Nav.Link 
              href="#products" 
              className="nav-link-custom"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('related-products');
              }}
            >
              Products
            </Nav.Link>
            <Nav.Link href="#deals" className="nav-link-custom">Deals</Nav.Link>
            <Nav.Link href="#about" className="nav-link-custom">About</Nav.Link>
            <Nav.Link 
              href="#cart" 
              className="nav-link-custom cart-link"
              onClick={(e) => {
                e.preventDefault();
                alert(`Cart: ${cartCount} item${cartCount !== 1 ? 's' : ''}\n\nFull cart view coming soon!`);
              }}
            >
              🛒 Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

// Export the Header component
export default Header;
