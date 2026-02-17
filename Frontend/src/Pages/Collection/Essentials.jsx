import React from 'react'
import CollectionCards from '../../components/ProductCard';

const Essentials = () => {
  const products = [
  // ================= Deodorant (6) =================
  {
    id: 1,
    name: "Fresh Active Deodorant Spray",
    category: "Deodorant",
    price: 12.99,
    oldPrice: 18.99,
    rating: 4,
    image: "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg"
  },
  {
    id: 2,
    name: "Ocean Breeze Body Spray",
    category: "Deodorant",
    price: 14.99,
    oldPrice: 19.99,
    rating: 5,
    image: "https://images.pexels.com/photos/6621140/pexels-photo-6621140.jpeg"
  },
  {
    id: 3,
    name: "Cool Sport Deodorant",
    category: "Deodorant",
    price: 11.99,
    oldPrice: 16.99,
    rating: 4,
    image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg"
  },
  {
    id: 4,
    name: "Charcoal Fresh Deo",
    category: "Deodorant",
    price: 13.99,
    oldPrice: 17.99,
    rating: 4,
    image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg"
  },
  {
    id: 5,
    name: "Long Lasting Energy Spray",
    category: "Deodorant",
    price: 15.99,
    oldPrice: 21.99,
    rating: 5,
    image: "https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg"
  },
  {
    id: 6,
    name: "Ultra Fresh Daily Deo",
    category: "Deodorant",
    price: 10.99,
    oldPrice: 15.99,
    rating: 3,
    image: "https://images.pexels.com/photos/4047143/pexels-photo-4047143.jpeg"
  },

  // ================= Perfume (6) =================
  {
    id: 7,
    name: "Luxury Oud Perfume",
    category: "Perfume",
    price: 49.99,
    oldPrice: 69.99,
    rating: 5,
    image: "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg"
  },
  {
    id: 8,
    name: "Floral Essence Perfume",
    category: "Perfume",
    price: 39.99,
    oldPrice: 59.99,
    rating: 4,
    image: "https://images.pexels.com/photos/4047143/pexels-photo-4047143.jpeg"
  },
  {
    id: 9,
    name: "Woody Musk Fragrance",
    category: "Perfume",
    price: 44.99,
    oldPrice: 64.99,
    rating: 5,
    image: "https://images.pexels.com/photos/6621140/pexels-photo-6621140.jpeg"
  },
  {
    id: 10,
    name: "Citrus Fresh Perfume",
    category: "Perfume",
    price: 34.99,
    oldPrice: 54.99,
    rating: 4,
    image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg"
  },
  {
    id: 11,
    name: "Midnight Black Perfume",
    category: "Perfume",
    price: 59.99,
    oldPrice: 79.99,
    rating: 5,
    image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg"
  },
  {
    id: 12,
    name: "Vanilla Gold Perfume",
    category: "Perfume",
    price: 42.99,
    oldPrice: 62.99,
    rating: 4,
    image: "https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg"
  },

  // ================= Grooming Kits (6) =================
  {
    id: 13,
    name: "Complete Beard Grooming Kit",
    category: "Grooming Kits",
    price: 29.99,
    oldPrice: 39.99,
    rating: 5,
    image: "https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg"
  },
  {
    id: 14,
    name: "Hair Styling Kit",
    category: "Grooming Kits",
    price: 24.99,
    oldPrice: 34.99,
    rating: 4,
    image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg"
  },
  {
    id: 15,
    name: "Men's Shaving Kit",
    category: "Grooming Kits",
    price: 19.99,
    oldPrice: 29.99,
    rating: 4,
    image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg"
  },
  {
    id: 16,
    name: "Luxury Grooming Gift Set",
    category: "Grooming Kits",
    price: 49.99,
    oldPrice: 69.99,
    rating: 5,
    image: "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg"
  },
  {
    id: 17,
    name: "Professional Trimmer Kit",
    category: "Grooming Kits",
    price: 59.99,
    oldPrice: 79.99,
    rating: 5,
    image: "https://images.pexels.com/photos/4047143/pexels-photo-4047143.jpeg"
  },
  {
    id: 18,
    name: "All-in-One Grooming Set",
    category: "Grooming Kits",
    price: 39.99,
    oldPrice: 59.99,
    rating: 4,
    image: "https://images.pexels.com/photos/6621140/pexels-photo-6621140.jpeg"
  },

  // ================= Skincare (6) =================
  {
    id: 19,
    name: "Hydrating Face Wash",
    category: "Skincare",
    price: 14.99,
    oldPrice: 19.99,
    rating: 4,
    image: "https://images.pexels.com/photos/4047143/pexels-photo-4047143.jpeg"
  },
  {
    id: 20,
    name: "Vitamin C Serum",
    category: "Skincare",
    price: 24.99,
    oldPrice: 34.99,
    rating: 5,
    image: "https://images.pexels.com/photos/6621462/pexels-photo-6621462.jpeg"
  },
  {
    id: 21,
    name: "Moisturizing Cream",
    category: "Skincare",
    price: 19.99,
    oldPrice: 29.99,
    rating: 4,
    image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg"
  },
  {
    id: 22,
    name: "Charcoal Face Mask",
    category: "Skincare",
    price: 16.99,
    oldPrice: 22.99,
    rating: 4,
    image: "https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg"
  },
  {
    id: 23,
    name: "Aloe Vera Gel",
    category: "Skincare",
    price: 12.99,
    oldPrice: 17.99,
    rating: 4,
    image: "https://images.pexels.com/photos/965989/pexels-photo-965989.jpeg"
  },
  {
    id: 24,
    name: "Anti-Aging Night Cream",
    category: "Skincare",
    price: 29.99,
    oldPrice: 39.99,
    rating: 5,
    image: "https://images.pexels.com/photos/6621140/pexels-photo-6621140.jpeg"
  }
];

  return (
    <div>
      <CollectionCards products={products} nameCategory={"Essential's"}/>
    </div>
  )
}

export default Essentials