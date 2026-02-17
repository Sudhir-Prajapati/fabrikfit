import React from 'react'
import CollectionCards from '../../../components/ProductCard';

const WomenAccessories = () => {

  const products = [
  // ================= Handbags (6) =================
  {
    id: 1,
    name: "Classic Leather Handbag",
    category: "Handbags",
    price: 129.99,
    oldPrice: 159.99,
    rating: 5,
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg"
  },
  {
    id: 2,
    name: "Elegant Shoulder Bag",
    category: "Handbags",
    price: 99.99,
    oldPrice: 129.99,
    rating: 4,
    image: "https://images.pexels.com/photos/5709661/pexels-photo-5709661.jpeg"
  },
  {
    id: 3,
    name: "Mini Crossbody Bag",
    category: "Handbags",
    price: 79.99,
    oldPrice: 99.99,
    rating: 4,
    image: "https://images.pexels.com/photos/6311648/pexels-photo-6311648.jpeg"
  },
  {
    id: 4,
    name: "Designer Tote Bag",
    category: "Handbags",
    price: 149.99,
    oldPrice: 189.99,
    rating: 5,
    image: "https://images.pexels.com/photos/1152078/pexels-photo-1152078.jpeg"
  },
  {
    id: 5,
    name: "Casual Canvas Handbag",
    category: "Handbags",
    price: 59.99,
    oldPrice: 79.99,
    rating: 4,
    image: "https://images.pexels.com/photos/6311650/pexels-photo-6311650.jpeg"
  },
  {
    id: 6,
    name: "Luxury Quilted Bag",
    category: "Handbags",
    price: 179.99,
    oldPrice: 219.99,
    rating: 5,
    image: "https://images.pexels.com/photos/1152079/pexels-photo-1152079.jpeg"
  },

  // ================= Jewelry (6) =================
  {
    id: 7,
    name: "Gold Plated Necklace",
    category: "Jewelry",
    price: 69.99,
    oldPrice: 89.99,
    rating: 5,
    image: "https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg"
  },
  {
    id: 8,
    name: "Silver Hoop Earrings",
    category: "Jewelry",
    price: 39.99,
    oldPrice: 59.99,
    rating: 4,
    image: "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg"
  },
  {
    id: 9,
    name: "Diamond Style Bracelet",
    category: "Jewelry",
    price: 89.99,
    oldPrice: 119.99,
    rating: 5,
    image: "https://images.pexels.com/photos/942878/pexels-photo-942878.jpeg"
  },
  {
    id: 10,
    name: "Pearl Drop Earrings",
    category: "Jewelry",
    price: 49.99,
    oldPrice: 69.99,
    rating: 4,
    image: "https://images.pexels.com/photos/10983783/pexels-photo-10983783.jpeg"
  },
  {
    id: 11,
    name: "Rose Gold Ring",
    category: "Jewelry",
    price: 59.99,
    oldPrice: 79.99,
    rating: 4,
    image: "https://images.pexels.com/photos/942879/pexels-photo-942879.jpeg"
  },
  {
    id: 12,
    name: "Crystal Pendant Necklace",
    category: "Jewelry",
    price: 74.99,
    oldPrice: 99.99,
    rating: 5,
    image: "https://images.pexels.com/photos/1454172/pexels-photo-1454172.jpeg"
  },

  // ================= Watches (6) =================
  {
    id: 13,
    name: "Elegant Rose Gold Watch",
    category: "Watches",
    price: 119.99,
    oldPrice: 149.99,
    rating: 5,
    image: "https://images.pexels.com/photos/364822/pexels-photo-364822.jpeg"
  },
  {
    id: 14,
    name: "Minimal White Dial Watch",
    category: "Watches",
    price: 89.99,
    oldPrice: 109.99,
    rating: 4,
    image: "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg"
  },
  {
    id: 15,
    name: "Luxury Crystal Watch",
    category: "Watches",
    price: 159.99,
    oldPrice: 199.99,
    rating: 5,
    image: "https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg"
  },
  {
    id: 16,
    name: "Slim Silver Strap Watch",
    category: "Watches",
    price: 99.99,
    oldPrice: 129.99,
    rating: 4,
    image: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg"
  },
  {
    id: 17,
    name: "Classic Black Strap Watch",
    category: "Watches",
    price: 79.99,
    oldPrice: 99.99,
    rating: 4,
    image: "https://images.pexels.com/photos/277319/pexels-photo-277319.jpeg"
  },
  {
    id: 18,
    name: "Premium Gold Mesh Watch",
    category: "Watches",
    price: 139.99,
    oldPrice: 169.99,
    rating: 5,
    image: "https://images.pexels.com/photos/9978726/pexels-photo-9978726.jpeg"
  },

  // ================= Sunglasses (6) =================
  {
    id: 19,
    name: "Oversized Fashion Sunglasses",
    category: "Sunglasses",
    price: 59.99,
    oldPrice: 79.99,
    rating: 5,
    image: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg"
  },
  {
    id: 20,
    name: "Cat Eye Sunglasses",
    category: "Sunglasses",
    price: 49.99,
    oldPrice: 69.99,
    rating: 4,
    image: "https://images.pexels.com/photos/46712/pexels-photo-46712.jpeg"
  },
  {
    id: 21,
    name: "Round Retro Sunglasses",
    category: "Sunglasses",
    price: 44.99,
    oldPrice: 64.99,
    rating: 4,
    image: "https://images.pexels.com/photos/46711/pexels-photo-46711.jpeg"
  },
  {
    id: 22,
    name: "Gradient Lens Sunglasses",
    category: "Sunglasses",
    price: 54.99,
    oldPrice: 74.99,
    rating: 4,
    image: "https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg"
  },
  {
    id: 23,
    name: "Luxury UV Protection Sunglasses",
    category: "Sunglasses",
    price: 79.99,
    oldPrice: 109.99,
    rating: 5,
    image: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg"
  },
  {
    id: 24,
    name: "Modern Square Frame Sunglasses",
    category: "Sunglasses",
    price: 69.99,
    oldPrice: 89.99,
    rating: 4,
    image: "https://images.pexels.com/photos/46713/pexels-photo-46713.jpeg"
  }
];

  return (
    <div>
      <CollectionCards products={products} nameCategory={"Women’s Accessories"}/>
    </div>
  )
}
export default WomenAccessories
