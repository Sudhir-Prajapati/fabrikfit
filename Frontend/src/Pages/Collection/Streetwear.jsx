import React from 'react'
import CollectionCards from '../../components/ProductCard'

const Streetwear = () => {

  const products = [
  // =============== Hoodies (6) ===============
  {
    id: 1,
    name: "Black Oversized Hoodie",
    category: "Hoodies",
    price: 49.99,
    oldPrice: 69.99,
    rating: 5,
    image: "https://images.pexels.com/photos/1004014/pexels-photo-1004014.jpeg"
  },
  {
    id: 2,
    name: "Grey Zip-Up Hoodie",
    category: "Hoodies",
    price: 54.99,
    oldPrice: 74.99,
    rating: 4,
    image: "https://images.pexels.com/photos/6613321/pexels-photo-6613321.jpeg"
  },
  {
    id: 3,
    name: "White Graphic Hoodie",
    category: "Hoodies",
    price: 59.99,
    oldPrice: 79.99,
    rating: 5,
    image: "https://images.pexels.com/photos/6969987/pexels-photo-6969987.jpeg"
  },
  {
    id: 4,
    name: "Brown Streetwear Hoodie",
    category: "Hoodies",
    price: 47.99,
    oldPrice: 67.99,
    rating: 4,
    image: "https://images.pexels.com/photos/9361174/pexels-photo-9361174.jpeg"
  },
  {
    id: 5,
    name: "Green Retro Hoodie",
    category: "Hoodies",
    price: 52.99,
    oldPrice: 72.99,
    rating: 4,
    image: "https://images.pexels.com/photos/288737/pexels-photo-288737.jpeg"
  },
  {
    id: 6,
    name: "Urban Printed Hoodie",
    category: "Hoodies",
    price: 64.99,
    oldPrice: 89.99,
    rating: 5,
    image: "https://images.pexels.com/photos/1703709/pexels-photo-1703709.jpeg"
  },

  // =============== T-Shirts (6) ===============
  {
    id: 7,
    name: "White Streetwear Tee",
    category: "T-Shirts",
    price: 24.99,
    oldPrice: 34.99,
    rating: 4,
    image: "https://images.pexels.com/photos/1003048/pexels-photo-1003048.jpeg"
  },
  {
    id: 8,
    name: "Black Graphic Tee",
    category: "T-Shirts",
    price: 26.99,
    oldPrice: 36.99,
    rating: 5,
    image: "https://images.pexels.com/photos/2208760/pexels-photo-2208760.jpeg"
  },
  {
    id: 9,
    name: "Red Oversized Tee",
    category: "T-Shirts",
    price: 28.99,
    oldPrice: 39.99,
    rating: 5,
    image: "https://images.pexels.com/photos/5462529/pexels-photo-5462529.jpeg"
  },
  {
    id: 10,
    name: "Grey Vintage Tee",
    category: "T-Shirts",
    price: 23.99,
    oldPrice: 32.99,
    rating: 4,
    image: "https://images.pexels.com/photos/277896/pexels-photo-277896.jpeg"
  },
  {
    id: 11,
    name: "Blue Minimalist Tee",
    category: "T-Shirts",
    price: 21.99,
    oldPrice: 30.99,
    rating: 4,
    image: "https://images.pexels.com/photos/3760809/pexels-photo-3760809.jpeg"
  },
  {
    id: 12,
    name: "Yellow Street Art Tee",
    category: "T-Shirts",
    price: 27.99,
    oldPrice: 38.99,
    rating: 5,
    image: "https://images.pexels.com/photos/842811/pexels-photo-842811.jpeg"
  },

  // =============== Jeans (6) ===============
  {
    id: 13,
    name: "Blue Loose Fit Jeans",
    category: "Jeans",
    price: 59.99,
    oldPrice: 79.99,
    rating: 5,
    image: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg"
  },
  {
    id: 14,
    name: "Black Ripped Jeans",
    category: "Jeans",
    price: 62.99,
    oldPrice: 82.99,
    rating: 4,
    image: "https://images.pexels.com/photos/3791632/pexels-photo-3791632.jpeg"
  },
  {
    id: 15,
    name: "Dark Blue Slim Jeans",
    category: "Jeans",
    price: 55.99,
    oldPrice: 75.99,
    rating: 4,
    image: "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg"
  },
  {
    id: 16,
    name: "Grey Street Jeans",
    category: "Jeans",
    price: 58.99,
    oldPrice: 78.99,
    rating: 5,
    image: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg"
  },
  {
    id: 17,
    name: "Distressed Denim Pants",
    category: "Jeans",
    price: 65.99,
    oldPrice: 89.99,
    rating: 5,
    image: "https://images.pexels.com/photos/2983475/pexels-photo-2983475.jpeg"
  },
  {
    id: 18,
    name: "Black Washed Jeans",
    category: "Jeans",
    price: 60.99,
    oldPrice: 80.99,
    rating: 4,
    image: "https://images.pexels.com/photos/2983466/pexels-photo-2983466.jpeg"
  },

  // =============== Caps (6) ===============
  {
    id: 19,
    name: "Black Classic Cap",
    category: "Caps",
    price: 19.99,
    oldPrice: 24.99,
    rating: 4,
    image: "https://images.pexels.com/photos/341518/pexels-photo-341518.jpeg"
  },
  {
    id: 20,
    name: "Red Streetwear Cap",
    category: "Caps",
    price: 21.99,
    oldPrice: 27.99,
    rating: 4,
    image: "https://images.pexels.com/photos/929424/pexels-photo-929424.jpeg"
  },
  {
    id: 21,
    name: "Snapback Cap",
    category: "Caps",
    price: 24.99,
    oldPrice: 31.99,
    rating: 5,
    image: "https://images.pexels.com/photos/5588025/pexels-photo-5588025.jpeg"
  },
  {
    id: 22,
    name: "Yellow Logo Cap",
    category: "Caps",
    price: 22.99,
    oldPrice: 29.99,
    rating: 4,
    image: "https://images.pexels.com/photos/953381/pexels-photo-953381.jpeg"
  },
  {
    id: 23,
    name: "Blue Washed Cap",
    category: "Caps",
    price: 19.99,
    oldPrice: 25.99,
    rating: 4,
    image: "https://images.pexels.com/photos/796606/pexels-photo-796606.jpeg"
  },
  {
    id: 24,
    name: "Street Art Print Cap",
    category: "Caps",
    price: 25.99,
    oldPrice: 34.99,
    rating: 5,
    image: "https://images.pexels.com/photos/2078789/pexels-photo-2078789.jpeg"
  }
];


  return (
    <div>
      <CollectionCards products={products} nameCategory={"Streetwear "}  />
    </div>
  )
}

export default Streetwear
