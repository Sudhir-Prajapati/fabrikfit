import React from 'react'
import CollectionCards from '../../../components/ProductCard'

const Shoe = () => {
  const products = [
  // Nike (5)
  {
    id: 1,
    name: "Nike Air Zoom Pegasus",
    category: "Nike",
    price: 129.99,
    oldPrice: 159.99,
    rating: 5,
    image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg"
  },
  {
    id: 2,
    name: "Nike Revolution 6",
    category: "Nike",
    price: 89.99,
    oldPrice: 109.99,
    rating: 4,
    image: "https://images.pexels.com/photos/19090/pexels-photo.jpg"
  },
  {
    id: 3,
    name: "Nike Air Max Alpha",
    category: "Nike",
    price: 139.99,
    oldPrice: 169.99,
    rating: 5,
    image: "https://images.pexels.com/photos/267202/pexels-photo-267202.jpeg"
  },
  {
    id: 4,
    name: "Nike Downshifter 12",
    category: "Nike",
    price: 79.99,
    oldPrice: 99.99,
    rating: 4,
    image: "https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg"
  },
  {
    id: 5,
    name: "Nike Court Vision Low",
    category: "Nike",
    price: 99.99,
    oldPrice: 129.99,
    rating: 4,
    image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg"
  },

  // Adidas (5)
  {
    id: 6,
    name: "Adidas Ultraboost 22",
    category: "Adidas",
    price: 149.99,
    oldPrice: 179.99,
    rating: 5,
    image: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg"
  },
  {
    id: 7,
    name: "Adidas Runfalcon 3",
    category: "Adidas",
    price: 89.99,
    oldPrice: 109.99,
    rating: 4,
    image: "https://images.pexels.com/photos/6311392/pexels-photo-6311392.jpeg"
  },
  {
    id: 8,
    name: "Adidas Superstar",
    category: "Adidas",
    price: 119.99,
    oldPrice: 149.99,
    rating: 5,
    image: "https://images.pexels.com/photos/936075/pexels-photo-936075.jpeg"
  },
  {
    id: 9,
    name: "Adidas Duramo SL",
    category: "Adidas",
    price: 79.99,
    oldPrice: 99.99,
    rating: 4,
    image: "https://images.pexels.com/photos/6311584/pexels-photo-6311584.jpeg"
  },
  {
    id: 10,
    name: "Adidas Galaxy 6",
    category: "Adidas",
    price: 69.99,
    oldPrice: 89.99,
    rating: 3,
    image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg"
  },

  // Puma (5)
  {
    id: 11,
    name: "Puma Smash v2",
    category: "Puma",
    price: 69.99,
    oldPrice: 89.99,
    rating: 4,
    image: "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg"
  },
  {
    id: 12,
    name: "Puma Flyer Runner",
    category: "Puma",
    price: 79.99,
    oldPrice: 99.99,
    rating: 4,
    image: "https://images.pexels.com/photos/6311642/pexels-photo-6311642.jpeg"
  },
  {
    id: 13,
    name: "Puma RS-X Reinvent",
    category: "Puma",
    price: 119.99,
    oldPrice: 149.99,
    rating: 5,
    image: "https://images.pexels.com/photos/6311644/pexels-photo-6311644.jpeg"
  },
  {
    id: 14,
    name: "Puma Electron E",
    category: "Puma",
    price: 74.99,
    oldPrice: 94.99,
    rating: 3,
    image: "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg"
  },
  {
    id: 15,
    name: "Puma Tazon 6",
    category: "Puma",
    price: 89.99,
    oldPrice: 119.99,
    rating: 4,
    image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg"
  },

  // Reebok (5)
  {
    id: 16,
    name: "Reebok Nano X3",
    category: "Reebok",
    price: 129.99,
    oldPrice: 159.99,
    rating: 5,
    image: "https://images.pexels.com/photos/6046189/pexels-photo-6046189.jpeg"
  },
  {
    id: 17,
    name: "Reebok Energen Lite",
    category: "Reebok",
    price: 79.99,
    oldPrice: 99.99,
    rating: 4,
    image: "https://images.pexels.com/photos/6046224/pexels-photo-6046224.jpeg"
  },
  {
    id: 18,
    name: "Reebok Classic Leather",
    category: "Reebok",
    price: 109.99,
    oldPrice: 139.99,
    rating: 5,
    image: "https://images.pexels.com/photos/7691086/pexels-photo-7691086.jpeg"
  },
  {
    id: 19,
    name: "Reebok Zig Kinetica",
    category: "Reebok",
    price: 119.99,
    oldPrice: 149.99,
    rating: 4,
    image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg"
  },
  {
    id: 20,
    name: "Reebok Runner 4.0",
    category: "Reebok",
    price: 69.99,
    oldPrice: 89.99,
    rating: 3,
    image: "https://images.pexels.com/photos/6311640/pexels-photo-6311640.jpeg"
  }
];

  return (
    <div>
      <CollectionCards products={products} nameCategory={"Shoe's"}/>
    </div>
  )
}

export default Shoe
