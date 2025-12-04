// Import React library
import React from 'react';

/**
 * SocialShare Component
 * Provides buttons for sharing the product on social media platforms
 * @returns {JSX.Element} Social media share buttons
 */
function SocialShare() {
  // Get current page URL for sharing
  const currentUrl = window.location.href;
  const productTitle = "Check out this amazing product!";

  // Social share handlers
  const shareOnTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(productTitle)}&url=${encodeURIComponent(currentUrl)}`,
      '_blank',
      'width=550,height=420'
    );
  };

  const shareOnFacebook = () => {
    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
      '_blank',
      'width=550,height=420'
    );
  };

  const shareOnPinterest = () => {
    window.open(
      `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(currentUrl)}&description=${encodeURIComponent(productTitle)}`,
      '_blank',
      'width=550,height=420'
    );
  };

  const copyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    alert('Link copied to clipboard! 📋');
  };

  return (
    <div className="social-share-section">
      <p className="share-label">Share this product:</p>
      <div className="share-buttons">
        {/* Twitter share button */}
        <button 
          className="share-btn twitter-btn" 
          onClick={shareOnTwitter}
          title="Share on Twitter"
        >
          🐦 Twitter
        </button>
        
        {/* Facebook share button */}
        <button 
          className="share-btn facebook-btn" 
          onClick={shareOnFacebook}
          title="Share on Facebook"
        >
          📘 Facebook
        </button>
        
        {/* Pinterest share button */}
        <button 
          className="share-btn pinterest-btn" 
          onClick={shareOnPinterest}
          title="Share on Pinterest"
        >
          📌 Pinterest
        </button>
        
        {/* Copy link button */}
        <button 
          className="share-btn copy-btn" 
          onClick={copyLink}
          title="Copy Link"
        >
          🔗 Copy Link
        </button>
      </div>
    </div>
  );
}

// Export the SocialShare component for use in App.js
export default SocialShare;
