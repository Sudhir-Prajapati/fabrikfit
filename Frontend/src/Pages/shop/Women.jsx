import React from 'react'
import CollectionCards from '../../components/ProductCard'
const womenProducts = [
  {
    id: 1,
    name: "Floral Summer Dress",
    category: "Dresses",
    price: 39.99,
    oldPrice: 59.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500"
  },
  {
    id: 2,
    name: "Casual Crop Top",
    category: "Tops",
    price: 24.99,
    oldPrice: 34.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500"
  },
  {
    id: 3,
    name: "High Waist Skinny Jeans",
    category: "Jeans",
    price: 49.99,
    oldPrice: 69.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500"
  },
  {
    id: 4,
    name: "Oversized Hoodie",
    category: "Hoodies",
    price: 44.99,
    oldPrice: 64.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500"
  },
  {
    id: 5,
    name: "Classic Denim Jacket",
    category: "Jackets",
    price: 59.99,
    oldPrice: 79.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
  },
  {
    id: 6,
    name: "Pleated Mini Skirt",
    category: "Skirts",
    price: 29.99,
    oldPrice: 39.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a13d38?w=500"
  },
  {
    id: 7,
    name: "Formal Office Shirt",
    category: "Shirts",
    price: 34.99,
    oldPrice: 49.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
  },
  {
    id: 8,
    name: "Yoga Track Pants",
    category: "Activewear",
    price: 39.99,
    oldPrice: 54.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1506629905607-c38d3b4c9d8c?w=500"
  },
  {
    id: 9,
    name: "Party Wear Gown",
    category: "Gowns",
    price: 89.99,
    oldPrice: 119.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=500"
  },
  {
    id: 10,
    name: "Knitted Winter Sweater",
    category: "Sweaters",
    price: 49.99,
    oldPrice: 69.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500"
  },
  {
    id: 11,
    name: "Leather Biker Jacket",
    category: "Jackets",
    price: 99.99,
    oldPrice: 139.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
  },
  {
    id: 12,
    name: "Cotton Night Suit Set",
    category: "Sleepwear",
    price: 29.99,
    oldPrice: 44.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500"
  },
  {
    id: 13,
    name: "Ethnic Kurti",
    category: "Ethnic Wear",
    price: 35.99,
    oldPrice: 55.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=500"
  },
  {
    id: 14,
    name: "Palazzo Pants",
    category: "Ethnic Wear",
    price: 27.99,
    oldPrice: 39.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500"
  },
  {
    id: 15,
    name: "Sports Bra",
    category: "Activewear",
    price: 22.99,
    oldPrice: 32.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1549068106-b024baf5062d?w=500"
  },
  {
    id: 16,
    name: "Long Cardigan",
    category: "Sweaters",
    price: 46.99,
    oldPrice: 66.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1520975928316-3c1b7e5f4d2c?w=500"
  },
  {
    id: 17,
    name: "Denim Shorts",
    category: "Shorts",
    price: 26.99,
    oldPrice: 36.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=500"
  },
  {
    id: 18,
    name: "Silk Party Top",
    category: "Tops",
    price: 31.99,
    oldPrice: 45.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500"
  },
  {
    id: 19,
    name: "Winter Wool Coat",
    category: "Coats",
    price: 119.99,
    oldPrice: 159.99,
    rating: 5,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500"
  },
  {
    id: 20,
    name: "Casual Jumpsuit",
    category: "Jumpsuits",
    price: 54.99,
    oldPrice: 74.99,
    rating: 4,
    image: "https://images.unsplash.com/photo-1503342452485-86b7f54527d2?w=500"
  }
];

const Women = () => {
  return (
    <div>
      <CollectionCards products={womenProducts} nameCategory={"Women's"}/>
    </div>
  )
}

export default Women