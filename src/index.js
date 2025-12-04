// Import React library
import React from 'react';
// Import ReactDOM for rendering React components to the DOM
import ReactDOM from 'react-dom/client';
// Import Bootstrap CSS for styling (must be imported before custom CSS)
import 'bootstrap/dist/css/bootstrap.min.css';
// Import custom global CSS
import './index.css';
// Import the root App component
import App from './App';
// Import CartProvider for global cart state
import { CartProvider } from './CartContext';
// Import performance measuring utility
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
