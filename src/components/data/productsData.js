// src/data/productsData.js

// 🔥 Helper function
const getCategoryFromImage = (imagePath) => {
  return imagePath.toLowerCase().includes("bags")
    ? "Bag Photo"
    : "Product Photo";
};

// ✅ Raw data (without category)
const rawProducts = [
  {
    id: 1,
    title: "Premium Fertilizers",
    description: "High-quality NPK fertilizers for enhanced crop yield and soil nutrition",
    image: "src/assets/productImage/Bags Mock up/IMG-20230711-WA0105 - Copy.jpg"
  },
  {
    id: 2,
    title: "Organic Fertilizers",
    description: "100% natural and eco-friendly fertilizers for sustainable farming",
    image: "src/assets/productImage/Bags Mock up/Prom Front.jpg"
  },
  {
    id: 3,
    title: "Bio Fertilizers",
    description: "Microbial-based fertilizers for improved soil health and plant growth",
    image: "src/assets/productImage/Lucknow Factor Products/IMG-20230711-WA0057.jpg"
  },
  {
    id: 4,
    title: "Plant Growth Promoters",
    description: "Advanced formulations to boost plant growth and productivity",
    image: "src/assets/productImage/Bags Mock up/IMG-20230711-WA0117.jpg"
  },
  {
    id: 5,
    title: "Micronutrients",
    description: "Essential micronutrient solutions for complete crop nutrition",
    image: "src/assets/productImage/Bags Mock up/IMG-20230711-WA0116.jpg"
  },
  {
    id: 6,
    title: "Crop Care Products",
    description: "Comprehensive crop protection and care solutions",
    image: "src/assets/productImage/Bags Mock up/Organic Manure 1.jpg"
  }
];

// ✅ Final processed data (category auto-filled)
export const productsData = rawProducts.map((item) => ({
  ...item,
  category: getCategoryFromImage(item.image)
}));

// ✅ Categories
export const productCategories = [
  "All",
  "Bag Photo",
  "Product Photo"
];