import React from 'react'
import CollectionCards from '../../../components/ProductCard';

const MenAccessories = () => {

  const products = [
  // ================= Watches (6) =================
  {
    id: 1,
    name: "Classic Leather Strap Watch",
    category: "Watches",
    price: 129.99,
    oldPrice: 159.99,
    rating: 5,
    image: "https://images.pexels.com/photos/277319/pexels-photo-277319.jpeg"
  },
  {
    id: 2,
    name: "Chronograph Steel Watch",
    category: "Watches",
    price: 149.99,
    oldPrice: 189.99,
    rating: 4,
    image: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg"
  },
  {
    id: 3,
    name: "Minimal Black Dial Watch",
    category: "Watches",
    price: 99.99,
    oldPrice: 129.99,
    rating: 4,
    image: "https://images.pexels.com/photos/9978726/pexels-photo-9978726.jpeg"
  },
  {
    id: 4,
    name: "Luxury Gold Finish Watch",
    category: "Watches",
    price: 199.99,
    oldPrice: 249.99,
    rating: 5,
    image: "https://images.pexels.com/photos/364822/pexels-photo-364822.jpeg"
  },
  {
    id: 5,
    name: "Sport Silicone Strap Watch",
    category: "Watches",
    price: 89.99,
    oldPrice: 119.99,
    rating: 4,
    image: "https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg"
  },
  {
    id: 6,
    name: "Silver Mesh Strap Watch",
    category: "Watches",
    price: 119.99,
    oldPrice: 149.99,
    rating: 4,
    image: "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg"
  },

  // ================= Wallets (6) =================
  {
    id: 7,
    name: "Genuine Leather Wallet",
    category: "Wallets",
    price: 49.99,
    oldPrice: 69.99,
    rating: 5,
    image: "https://images.pexels.com/photos/2079438/pexels-photo-2079438.jpeg"
  },
  {
    id: 8,
    name: "Slim Card Holder Wallet",
    category: "Wallets",
    price: 39.99,
    oldPrice: 59.99,
    rating: 4,
    image: "https://images.pexels.com/photos/4968632/pexels-photo-4968632.jpeg"
  },
  {
    id: 9,
    name: "Zip Around Leather Wallet",
    category: "Wallets",
    price: 59.99,
    oldPrice: 79.99,
    rating: 4,
    image: "https://images.pexels.com/photos/6046224/pexels-photo-6046224.jpeg"
  },
  {
    id: 10,
    name: "Classic Brown Bifold Wallet",
    category: "Wallets",
    price: 44.99,
    oldPrice: 64.99,
    rating: 4,
    image: "https://images.pexels.com/photos/2079450/pexels-photo-2079450.jpeg"
  },
  {
    id: 11,
    name: "RFID Blocking Wallet",
    category: "Wallets",
    price: 54.99,
    oldPrice: 74.99,
    rating: 5,
    image: "https://images.pexels.com/photos/373945/pexels-photo-373945.jpeg"
  },
  {
    id: 12,
    name: "Premium Black Leather Wallet",
    category: "Wallets",
    price: 69.99,
    oldPrice: 89.99,
    rating: 5,
    image: "https://images.pexels.com/photos/2079451/pexels-photo-2079451.jpeg"
  },

  // ================= Belts (6) =================
  {
    id: 13,
    name: "Formal Leather Belt",
    category: "Belts",
    price: 34.99,
    oldPrice: 49.99,
    rating: 4,
    image: "https://images.pexels.com/photos/19090/pexels-photo.jpg"
  },
  {
    id: 14,
    name: "Reversible Casual Belt",
    category: "Belts",
    price: 29.99,
    oldPrice: 44.99,
    rating: 4,
    image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg"
  },
  {
    id: 15,
    name: "Classic Brown Leather Belt",
    category: "Belts",
    price: 39.99,
    oldPrice: 59.99,
    rating: 5,
    image: "https://images.pexels.com/photos/6311584/pexels-photo-6311584.jpeg"
  },
  {
    id: 16,
    name: "Automatic Buckle Belt",
    category: "Belts",
    price: 44.99,
    oldPrice: 64.99,
    rating: 4,
    image: "https://images.pexels.com/photos/936075/pexels-photo-936075.jpeg"
  },
  {
    id: 17,
    name: "Textured Designer Belt",
    category: "Belts",
    price: 49.99,
    oldPrice: 69.99,
    rating: 5,
    image: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg"
  },
  {
    id: 18,
    name: "Minimal Matte Black Belt",
    category: "Belts",
    price: 32.99,
    oldPrice: 52.99,
    rating: 4,
    image: "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg"
  },

  // ================= Sunglasses (6) =================
  {
    id: 19,
    name: "Aviator Metal Sunglasses",
    category: "Sunglasses",
    price: 59.99,
    oldPrice: 79.99,
    rating: 5,
    image: "https://images.pexels.com/photos/46710/pexels-photo-46710.jpeg"
  },
  {
    id: 20,
    name: "Wayfarer Black Sunglasses",
    category: "Sunglasses",
    price: 49.99,
    oldPrice: 69.99,
    rating: 4,
    image: "https://images.pexels.com/photos/46711/pexels-photo-46711.jpeg"
  },
  {
    id: 21,
    name: "Polarized Sport Sunglasses",
    category: "Sunglasses",
    price: 69.99,
    oldPrice: 89.99,
    rating: 5,
    image: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg"
  },
  {
    id: 22,
    name: "Round Retro Sunglasses",
    category: "Sunglasses",
    price: 44.99,
    oldPrice: 64.99,
    rating: 4,
    image: "https://images.pexels.com/photos/701877/pexels-photo-701877.jpeg"
  },
  {
    id: 23,
    name: "Gradient Lens Sunglasses",
    category: "Sunglasses",
    price: 54.99,
    oldPrice: 74.99,
    rating: 4,
    image: "https://images.pexels.com/photos/936075/pexels-photo-936075.jpeg"
  },
  {
    id: 24,
    name: "Premium UV Protection Sunglasses",
    category: "Sunglasses",
    price: 79.99,
    oldPrice: 109.99,
    rating: 5,
    image: "https://images.pexels.com/photos/46712/pexels-photo-46712.jpeg"
  }
];

  return (
    <div>
        <CollectionCards products={products} nameCategory={"Men’s Accessories"}/>
    </div>
  )
}

export default MenAccessories
