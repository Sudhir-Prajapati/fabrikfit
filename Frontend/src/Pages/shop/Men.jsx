import React from 'react'
import CollectionCards from '../../components/ProductCard'
const products = [
// ================= T-SHIRTS =================
  {
    id: 1,
    name: "Basic White T-Shirt",
    category: "T-Shirts",
    price: 19.99,
    oldPrice: 29.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
  },
  {
    id: 2,
    name: "Black Oversized T-Shirt",
    category: "T-Shirts",
    price: 24.99,
    oldPrice: 34.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500"
  },
  {
    id: 3,
    name: "Streetwear Graphic Tee",
    category: "T-Shirts",
    price: 29.99,
    oldPrice: 39.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1516826957135-700dedea698c?w=500"
  },
  {
    id: 4,
    name: "Navy Blue Cotton T-Shirt",
    category: "T-Shirts",
    price: 22.99,
    oldPrice: 32.99,
    rating: 4,
    image: "https://static.ticimax.cloud/5334/uploads/urunresimleri/buyuk/madmext-bisiklet-yaka-basic-tisort-lac-ae9ab6.jpg"
  },
  {
    id: 5,
    name: "Minimal Logo T-Shirt",
    category: "T-Shirts",
    price: 27.99,
    oldPrice: 37.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500"
  },

  // ================= HOODIES =================
  {
    id: 6,
    name: "Classic Grey Hoodie",
    category: "Hoodies",
    price: 49.99,
    oldPrice: 69.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"
  },
  {
    id: 7,
    name: "Black Zip Hoodie",
    category: "Hoodies",
    price: 54.99,
    oldPrice: 74.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500"
  },
  {
    id: 8,
    name: "Oversized Street Hoodie",
    category: "Hoodies",
    price: 59.99,
    oldPrice: 79.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500"
  },
  {
    id: 9,
    name: "Sport Training Hoodie",
    category: "Hoodies",
    price: 52.99,
    oldPrice: 72.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=500"
  },
  {
    id: 10,
    name: "Winter Fleece Hoodie",
    category: "Hoodies",
    price: 64.99,
    oldPrice: 89.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1608234807905-4466023792f5?w=500"
  },

  // ================= JEANS =================
  {
    id: 11,
    name: "Slim Fit Blue Jeans",
    category: "Jeans",
    price: 59.99,
    oldPrice: 79.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
  },
  {
    id: 12,
    name: "Ripped Skinny Jeans",
    category: "Jeans",
    price: 64.99,
    oldPrice: 89.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=500"
  },
  {
    id: 13,
    name: "Dark Wash Denim Jeans",
    category: "Jeans",
    price: 62.99,
    oldPrice: 82.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500"
  },
  {
    id: 14,
    name: "Straight Fit Classic Jeans",
    category: "Jeans",
    price: 55.99,
    oldPrice: 75.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500"
  },
  {
    id: 15,
    name: "Light Blue Casual Jeans",
    category: "Jeans",
    price: 58.99,
    oldPrice: 78.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=500"
  },

  // ================= JACKETS =================
  {
    id: 16,
    name: "Denim Trucker Jacket",
    category: "Jackets",
    price: 79.99,
    oldPrice: 109.99,
    rating: 5,
    image: "https://www.aninebing.com/cdn/shop/files/AB_RORYJACKET_VINTAGEBLUE_A-01-7052-435_PACKSHOT_FRONTVIEW_01.jpg?v=1741385185"
  },
  {
    id: 17,
    name: "Bomber Jacket Green",
    category: "Jackets",
    price: 84.99,
    oldPrice: 114.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500"
  },
  {
    id: 18,
    name: "Leather Biker Jacket",
    category: "Jackets",
    price: 129.99,
    oldPrice: 159.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
  },
  {
    id: 19,
    name: "Winter Puffer Jacket",
    category: "Jackets",
    price: 119.99,
    oldPrice: 149.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=500"
  },
  {
    id: 20,
    name: "Casual Cotton Jacket",
    category: "Jackets",
    price: 74.99,
    oldPrice: 99.99,
    rating: 4,
    image: "https://image.hm.com/assets/hm/84/98/84984de1d58b019284730b208f013b5f688befc0.jpg?imwidth=2160"
  }
];

const Men = () => {
  return (
    <div>
      <CollectionCards products={products} nameCategory={"Men's"}/>
    </div>
  )
}

export default Men