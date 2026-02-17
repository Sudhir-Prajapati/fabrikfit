import React from 'react';
import { Heart, Star } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../ReduxStore/cartSlice';
import { setPriceRange, setSortOrder, toogleCategory } from '../ReduxStore/filterSlice';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch()

  return (
    <div className="bg-white group cursor-pointer">
      <div className="aspect-[4/5] overflow-hidden rounded-md bg-gray-100">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover object-center" />
      </div>
      <div className="mt-4">
        <h3 className="text-sm font-bold text-gray-900">{product.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-red-600 font-bold">${product.price}</span>
          <span className="text-gray-400 line-through text-sm">${product.oldPrice}</span>
        </div>
        <div className="flex text-yellow-400 mt-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill={i < product.rating ? "currentColor" : "none"} />
          ))}
        </div>
        <div className="mt-4 flex gap-2">
          <button onClick={() => { dispatch(addToCart(product)) }} className="flex-1 bg-blue-600 text-white py-2 rounded text-sm font-semibold hover:bg-blue-700 transition">
            Add to Cart
          </button>
          {/* <button className="p-2 border rounded border-gray-300 hover:bg-gray-50">
          <Heart size={20} className="text-gray-600" />
        </button> */}
        </div>
      </div>
    </div>
  )


};

export default function CollectionCards({ products, nameCategory }) {

  const dispatch = useDispatch()

  const categories = [...new Set(products.map(p => p.category))]
  // console.log(category);

  const prices = []

  products.map((pro) => {
    prices.push(pro.price)
  })
  const SortedPrice = prices.sort((a, b) => a - b)
  const minPrice = SortedPrice[0]
  const maxPrice = SortedPrice[SortedPrice.length - 1]

  const selection = useSelector((state) => state)
  const selectedCategory = selection.filters.selectedCategory
  const priceRange = useSelector(state => state.filters.priceRange)
  const sortOrder = useSelector(state => state.filters.sortOrder)

  // console.log(selectedCategory);

  let filteredProducts = products.filter(product => {

    const categoryMatch = selectedCategory.length === 0 || selectedCategory.includes(product.category)

    const priceMatch = product.price <= priceRange


    return categoryMatch && priceMatch
  })

  if(sortOrder === "low")
  {
    filteredProducts = [...filteredProducts].sort((a,b) => a.price - b.price )
  }
  if(sortOrder === "high")
  {
    filteredProducts = [...filteredProducts].sort((a,b) => b.price - a.price )
  }
  if(sortOrder === "new")
  {
    filteredProducts = [...filteredProducts]
  }

  console.log("filterproduct",filteredProducts);


  return (
    <div className="bg-gray-50 min-h-screen p-6 font-sans">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8 text-center">
        {/* <nav className="text-sm text-gray-500 mb-4">Home &gt; Shop &gt; Men</nav> */}
        <h1 className="text-4xl font-bold text-slate-800">{nameCategory} Collection</h1>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8 bg-white p-6 rounded-lg shadow-sm h-fit">
          <h2 className="font-bold text-lg border-b pb-2">Filter By</h2>

          <div>
            <h3 className="font-bold mb-3">Category</h3>
            {categories.map(cat => (
              <label key={cat} className="flex items-center gap-2 mb-2 text-sm text-gray-600">
                <input type="checkbox" value={priceRange} checked={selectedCategory.includes(cat)} className="rounded border-gray-300 text-blue-600" onChange={() => dispatch(toogleCategory(cat))} />
                {cat}
              </label>
            ))}
          </div>

          <div>
            <h3 className="font-bold mb-3">Price Range</h3>
            <input type="range" className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer" min={minPrice} max={maxPrice} onChange={(e) => dispatch(setPriceRange(Number(e.target.value)))} />
            <div className="flex justify-between text-xs font-bold mt-2">
              <span>${minPrice}</span>
              <span>${priceRange}</span>
            </div>
          </div>

          {/* <div>
            <h3 className="font-bold mb-3">Size</h3>
            <div className="flex flex-wrap gap-2">
              {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                <button key={size} className="border px-3 py-1 text-xs rounded hover:border-blue-500">{size}</button>
              ))}
            </div>
          </div> */}

          {/* <div>
            <h3 className="font-bold mb-3">Color</h3>
            <div className="flex gap-2">
              {['bg-black', 'bg-slate-600', 'bg-gray-300', 'bg-blue-600', 'bg-red-600'].map(color => (
                <div key={color} className={`w-6 h-6 rounded-full cursor-pointer ${color}`} />
              ))}
            </div>
          </div> */}
        </aside>

        {/* Product Section */}
        <main className="flex-1">
          <div className="flex justify-end mb-6 items-center gap-2">
            <span className="text-sm font-medium">Sort By:</span>
            <select className="border rounded px-4 py-2 text-sm bg-white outline-none" onChange={(e) => dispatch(setSortOrder(e.target.value))}>
              <option value="new">Newest</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}