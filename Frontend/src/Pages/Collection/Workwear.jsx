import React from 'react'
import CollectionCards from '../../components/ProductCard';

const Workwear = () => {

  const products = [
    // ================= Blazers (6) =================
    {
      id: 1,
      name: "Classic Black Blazer",
      category: "Blazers",
      price: 119.99,
      oldPrice: 149.99,
      rating: 5,
      image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg"
    },
    {
      id: 2,
      name: "Navy Slim Fit Blazer",
      category: "Blazers",
      price: 124.99,
      oldPrice: 159.99,
      rating: 4,
      image: "https://images.pexels.com/photos/1124465/pexels-photo-1124465.jpeg"
    },
    {
      id: 3,
      name: "Grey Office Blazer",
      category: "Blazers",
      price: 109.99,
      oldPrice: 139.99,
      rating: 4,
      image: "https://images.pexels.com/photos/7691086/pexels-photo-7691086.jpeg"
    },
    {
      id: 4,
      name: "Charcoal Business Blazer",
      category: "Blazers",
      price: 129.99,
      oldPrice: 169.99,
      rating: 5,
      image: "https://images.pexels.com/photos/3775534/pexels-photo-3775534.jpeg"
    },
    {
      id: 5,
      name: "Brown Textured Blazer",
      category: "Blazers",
      price: 134.99,
      oldPrice: 174.99,
      rating: 4,
      image: "https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg"
    },
    {
      id: 6,
      name: "Light Blue Formal Blazer",
      category: "Blazers",
      price: 114.99,
      oldPrice: 149.99,
      rating: 4,
      image: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg"
    },

    // ================= Formal Shirts (6) =================
    {
      id: 7,
      name: "White Office Shirt",
      category: "Formal Shirts",
      price: 39.99,
      oldPrice: 54.99,
      rating: 5,
      image: "https://images.pexels.com/photos/428338/pexels-photo-428338.jpeg"
    },
    {
      id: 8,
      name: "Light Blue Cotton Shirt",
      category: "Formal Shirts",
      price: 44.99,
      oldPrice: 59.99,
      rating: 4,
      image: "https://images.pexels.com/photos/2065195/pexels-photo-2065195.jpeg"
    },
    {
      id: 9,
      name: "Striped Business Shirt",
      category: "Formal Shirts",
      price: 49.99,
      oldPrice: 64.99,
      rating: 4,
      image: "https://images.pexels.com/photos/3775164/pexels-photo-3775164.jpeg"
    },
    {
      id: 10,
      name: "Slim Fit Black Shirt",
      category: "Formal Shirts",
      price: 42.99,
      oldPrice: 57.99,
      rating: 5,
      image: "https://images.pexels.com/photos/3760613/pexels-photo-3760613.jpeg"
    },
    {
      id: 11,
      name: "Grey Office Shirt",
      category: "Formal Shirts",
      price: 41.99,
      oldPrice: 56.99,
      rating: 4,
      image: "https://images.pexels.com/photos/936117/pexels-photo-936117.jpeg"
    },
    {
      id: 12,
      name: "Formal Checked Shirt",
      category: "Formal Shirts",
      price: 46.99,
      oldPrice: 61.99,
      rating: 4,
      image: "https://images.pexels.com/photos/532588/pexels-photo-532588.jpeg"
    },

    // ================= Formal Pants (6) =================
    {
      id: 13,
      name: "Black Formal Trousers",
      category: "Formal Pants",
      price: 59.99,
      oldPrice: 79.99,
      rating: 5,
      image: "https://images.pexels.com/photos/2983464/pexels-photo-2983464.jpeg"
    },
    {
      id: 14,
      name: "Navy Slim Fit Pants",
      category: "Formal Pants",
      price: 64.99,
      oldPrice: 84.99,
      rating: 4,
      image: "https://images.pexels.com/photos/2983475/pexels-photo-2983475.jpeg"
    },
    {
      id: 15,
      name: "Grey Office Pants",
      category: "Formal Pants",
      price: 62.99,
      oldPrice: 82.99,
      rating: 4,
      image: "https://images.pexels.com/photos/2983466/pexels-photo-2983466.jpeg"
    },
    {
      id: 16,
      name: "Charcoal Business Trousers",
      category: "Formal Pants",
      price: 66.99,
      oldPrice: 86.99,
      rating: 5,
      image: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg"
    },
    {
      id: 17,
      name: "Beige Formal Pants",
      category: "Formal Pants",
      price: 58.99,
      oldPrice: 78.99,
      rating: 4,
      image: "https://images.pexels.com/photos/532220/pexels-photo-532220.jpeg"
    },
    {
      id: 18,
      name: "Dark Brown Office Pants",
      category: "Formal Pants",
      price: 61.99,
      oldPrice: 81.99,
      rating: 4,
      image: "https://images.pexels.com/photos/3775534/pexels-photo-3775534.jpeg"
    },

    // ================= Formal Shoes (6) =================
    {
      id: 19,
      name: "Black Leather Oxford Shoes",
      category: "Formal Shoes",
      price: 89.99,
      oldPrice: 119.99,
      rating: 5,
      image: "https://images.pexels.com/photos/19090/pexels-photo.jpg"
    },
    {
      id: 20,
      name: "Brown Derby Shoes",
      category: "Formal Shoes",
      price: 94.99,
      oldPrice: 124.99,
      rating: 4,
      image: "https://images.pexels.com/photos/267202/pexels-photo-267202.jpeg"
    },
    {
      id: 21,
      name: "Classic Office Loafers",
      category: "Formal Shoes",
      price: 84.99,
      oldPrice: 109.99,
      rating: 4,
      image: "https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg"
    },
    {
      id: 22,
      name: "Premium Black Formal Shoes",
      category: "Formal Shoes",
      price: 99.99,
      oldPrice: 129.99,
      rating: 5,
      image: "https://images.pexels.com/photos/2529147/pexels-photo-2529147.jpeg"
    },
    {
      id: 23,
      name: "Dark Brown Leather Shoes",
      category: "Formal Shoes",
      price: 92.99,
      oldPrice: 122.99,
      rating: 4,
      image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg"
    },
    {
      id: 24,
      name: "Business Style Monk Strap Shoes",
      category: "Formal Shoes",
      price: 104.99,
      oldPrice: 139.99,
      rating: 5,
      image: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg"
    }
  ];



  return (
    <div>
      <CollectionCards products={products} nameCategory={"Workwear "} />
    </div>
  )
}

export default Workwear
