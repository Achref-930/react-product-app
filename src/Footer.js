// Import React library
import React from 'react';
// Import Bootstrap Container and Row/Col
import { Container, Row, Col } from 'react-bootstrap';

/**
 * Footer Component
 * Site footer with links, social media, and copyright info
 * @returns {JSX.Element} Footer section
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Container>
        <Row className="py-4">
          {/* Company Info */}
          <Col md={4} className="mb-4 mb-md-0">
            <h5 className="footer-heading">
              <span className="footer-logo">🎧</span> TechStore
            </h5>
            <p className="footer-text">
              Your destination for premium tech products. Quality guaranteed, customer satisfaction our priority.
            </p>
            {/* Social Media Links */}
            <div className="social-links">
              <a href="#facebook" className="social-icon" title="Facebook">📘</a>
              <a href="#twitter" className="social-icon" title="Twitter">🐦</a>
              <a href="#instagram" className="social-icon" title="Instagram">📷</a>
              <a href="#youtube" className="social-icon" title="YouTube">▶️</a>
            </div>
          </Col>

          {/* Quick Links */}
          <Col md={4} className="mb-4 mb-md-0">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#shipping">Shipping Info</a></li>
              <li><a href="#returns">Returns & Exchanges</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </Col>

          {/* Customer Service */}
          <Col md={4}>
            <h5 className="footer-heading">Customer Service</h5>
            <ul className="footer-links">
              <li><a href="#track">Track Order</a></li>
              <li><a href="#warranty">Warranty</a></li>
              <li><a href="#support">Support Center</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
            </ul>
          </Col>
        </Row>

        {/* Copyright */}
        <Row>
          <Col className="text-center py-3 border-top">
            <p className="footer-copyright mb-0">
              © {currentYear} TechStore. All rights reserved. Made with ❤️ by Alex
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

// Export the Footer component
export default Footer;
