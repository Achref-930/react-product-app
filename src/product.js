// Product data object containing all product information
// This object will be imported into all component files
const product = {
  name: "Premium Wireless Headphones",
  price: "$199.99",
  description: "Experience crystal-clear audio with our latest wireless headphones. Featuring active noise cancellation, 30-hour battery life, and premium comfort for all-day wear. Perfect for music lovers and professionals alike.",
  image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
  
  // Product rating (out of 5 stars)
  rating: 4.8,
  
  // Total number of customer reviews
  reviews: 2450,
  
  // Available stock quantity
  stock: 3,
  
  // Key product features/specifications
  features: [
    "Active Noise Cancellation (ANC)",
    "30-Hour Battery Life",
    "Bluetooth 5.0 Connectivity",
    "Premium Comfort Padding",
    "Built-in Microphone",
    "Foldable Design"
  ],
  
  // Available color options
  colors: ["Black", "Silver", "Rose Gold"],
  
  // Available size options (if applicable)
  sizes: ["One Size"]
};

// Export the product object so it can be used in other components
export default product;
