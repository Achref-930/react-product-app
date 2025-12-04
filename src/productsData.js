// Products data array containing all available products
// This simulates a product database or API response

const productsData = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: "$199.99",
    description: "Experience crystal-clear audio with our latest wireless headphones. Featuring active noise cancellation, 30-hour battery life, and premium comfort for all-day wear. Perfect for music lovers and professionals alike.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    rating: 4.8,
    reviews: 2450,
    stock: 3,
    features: [
      "Active Noise Cancellation (ANC)",
      "30-Hour Battery Life",
      "Bluetooth 5.0 Connectivity",
      "Premium Comfort Padding",
      "Built-in Microphone",
      "Foldable Design"
    ],
    colors: ["Black", "Silver", "Rose Gold"],
    sizes: ["One Size"]
  },
  {
    id: 2,
    name: "Smart Fitness Watch Pro",
    price: "$249.99",
    description: "Track your fitness goals with precision. Features heart rate monitoring, GPS tracking, sleep analysis, and 50+ workout modes. Water-resistant up to 50m and 7-day battery life.",
    image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=500&h=500&fit=crop",
    rating: 4.6,
    reviews: 1823,
    stock: 15,
    features: [
      "Heart Rate Monitoring",
      "Built-in GPS",
      "Sleep Tracking",
      "50+ Workout Modes",
      "Water-Resistant 50m",
      "7-Day Battery Life"
    ],
    colors: ["Black", "Navy Blue", "Coral Pink"],
    sizes: ["Small", "Medium", "Large"]
  },
  {
    id: 3,
    name: "Ultra Portable Speaker",
    price: "$89.99",
    description: "Take your music anywhere with this compact yet powerful Bluetooth speaker. 360-degree sound, 12-hour playtime, and rugged waterproof design make it perfect for outdoor adventures.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
    rating: 4.7,
    reviews: 3102,
    stock: 25,
    features: [
      "360-Degree Sound",
      "12-Hour Playtime",
      "IPX7 Waterproof",
      "Wireless Stereo Pairing",
      "Built-in Microphone",
      "Compact Design"
    ],
    colors: ["Midnight Black", "Ocean Blue", "Sunset Orange"],
    sizes: ["One Size"]
  },
  {
    id: 4,
    name: "Wireless Charging Pad",
    price: "$39.99",
    description: "Effortlessly charge your devices with our fast wireless charging pad. Compatible with all Qi-enabled devices, featuring intelligent temperature control and LED indicator.",
    image: "https://images.unsplash.com/photo-1591290619762-5b5e2a0f95f0?w=500&h=500&fit=crop",
    rating: 4.5,
    reviews: 987,
    stock: 50,
    features: [
      "Fast Wireless Charging",
      "Qi-Compatible",
      "Temperature Control",
      "LED Indicator",
      "Non-Slip Surface",
      "Compact Design"
    ],
    colors: ["White", "Black"],
    sizes: ["One Size"]
  },
  {
    id: 5,
    name: "Noise-Canceling Earbuds",
    price: "$149.99",
    description: "Premium true wireless earbuds with active noise cancellation. Crystal-clear calls, touch controls, and 24-hour battery life with charging case. Perfect for work and play.",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&h=500&fit=crop",
    rating: 4.9,
    reviews: 4521,
    stock: 8,
    features: [
      "Active Noise Cancellation",
      "24-Hour Battery Life",
      "Touch Controls",
      "IPX4 Water Resistance",
      "Premium Sound Quality",
      "Wireless Charging Case"
    ],
    colors: ["White", "Black", "Midnight Blue"],
    sizes: ["One Size"]
  },
  {
    id: 6,
    name: "4K Webcam Pro",
    price: "$129.99",
    description: "Professional-grade 4K webcam for streaming and video calls. Auto-focus, light correction, and built-in stereo microphones deliver studio-quality video and audio.",
    image: "https://images.unsplash.com/photo-1633194728818-9f4f207bce3d?w=500&h=500&fit=crop",
    rating: 4.7,
    reviews: 1456,
    stock: 12,
    features: [
      "4K Ultra HD Resolution",
      "Auto-Focus",
      "Light Correction",
      "Stereo Microphones",
      "Wide-Angle Lens",
      "Universal Clip Mount"
    ],
    colors: ["Black"],
    sizes: ["One Size"]
  }
];

// Export the products array
export default productsData;
