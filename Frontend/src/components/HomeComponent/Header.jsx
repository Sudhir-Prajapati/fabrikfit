import React, { useState } from 'react'
import { IoIosMenu, IoMdClose } from 'react-icons/io'
import { IoCartOutline } from 'react-icons/io5'
import { MdChevronRight } from 'react-icons/md'
// import ShoppingCart from './ShoppingCart'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Header = () => {

  const [openMenu, setOpenMenu] = useState(null)

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu)
  }

  const state = useSelector((state) => state)
  console.log(state);

  return (

    <header className='flex justify-between items-center px-6 py-4 bg-transparent text-black uppercase'>
      <Link to="/" className="text-2xl font-bold">FabrikFit</Link>

      {/* Mobile Menu Button */}
      <button onClick={() => toggleMenu("mobile")} className='lg:hidden flex items-center px-2 py-1 border rounded text-black border-gray-400 cursor-pointer'>
        <IoIosMenu className='text-3xl' />
      </button>

      {/* Desktop Navigation */}
      <nav className='hidden lg:block relative'>
        <ul className='flex gap-6 font-medium'>
          <Link to="/"><li className='cursor-pointer hover:text-indigo-700'>Home</li></Link>

          {/* shop Dropdown */}
          <li className='group relative cursor-pointer'>
            <Link to="/shop/men"><span className='hover:text-indigo-700'>Shop</span></Link>

            {/* dropDown Menu */}
            <ul className='absolute left-0 top-full mt-2 w-48 bg-white text-black rounded-md shadow-lg opacity-0 
                group-hover:opacity-100 group-hover:visible invisible transition-all duration-300 z-50'>
              <Link to="/shop/men"><li className='px-4 py-2 hover:bg-gray-100  hover:text-indigo-700 '>Men</li></Link>
              <Link to="/shop/women"><li className='px-4 py-2 hover:bg-gray-100  hover:text-indigo-700 '>Women</li></Link>


              {/* subMenu  */}
              <li className='relative group/submenu'>
                <Link to="/shop/accessories/shoe"><span className='px-4 py-2 hover:bg-gray-100  hover:text-indigo-700 flex items-center justify-between' >Accessories <MdChevronRight /> </span></Link>
                <ul className='absolute left-full top-0 ml-1 w-44 bg-white text-black shadow-lg opacity-0 group-hover/submenu:opacity-100 invisible group-hover/submenu:visible transition-all duration-300 z-50'>
                  <Link to="/shop/accessories/shoe"><li className='px-4 py-2 hover:bg-gray-100 hover:text-indigo-700'>Shoes</li></Link>
                  <Link to="/shop/accessories/MenAccessories"><li className='px-4 py-2 hover:bg-gray-100 hover:text-indigo-700'>Men's Accessories</li></Link>
                  <Link to="/shop/accessories/WomenAccessories"><li className='px-4 py-2 hover:bg-gray-100 hover:text-indigo-700'>Women's Accessories</li></Link>
                </ul>
              </li>
            </ul>
          </li>

          {/* Collection DropDown */}
          <li className='group relative cursor-pointer'>
           <Link to="/collection/essentials"><span className='hover:text-indigo-700'>Collection</span></Link> 
            <ul className='absolute left-0 top-full mt-2 w-56 bg-white text-black rounded-md shadow-lg opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-all duration-300 z-50'>
              <Link to="/collection/essentials"><li className='px-4 py-2 hover:bg-gray-100  hover:text-indigo-700 '>Essentials</li></Link>
              <Link to="/collection/streetwear"><li className='px-4 py-2 hover:bg-gray-100  hover:text-indigo-700 '>Streatwear</li></Link>
              <Link to="/collection/workwear"><li className='px-4 py-2 hover:bg-gray-100  hover:text-indigo-700 '>Workwear</li></Link>
            </ul>
          </li>
          <Link to="/lookbook"><li className="cursor-pointer hover:text-indigo-700">LookBook</li></Link>
          <Link to="/contact"><li className="cursor-pointer hover:text-indigo-700">Contact</li></Link>
        </ul>
      </nav>

      {/* Mobile Navigation */}
      {
        openMenu === "mobile" && (
          <nav className='lg:hidden fixed inset-0 bg-gray-950 z-50 flex flex-col'>
            <div className='bg-white w-3/4 max-w-xs h-full p-6 shadow-lg overflow-y-auto'>
              <button onClick={() => setOpenMenu(null)}
                className='flex items-center px-2 border rounded text-black border-gray-400 cursor-pointer mb-6 '><IoMdClose /></button>

              <ul className='flex flex-col gap-4 font-medium '>
                <li className='cursor-pointer hover:text-indigo-700'>Home</li>

                {/* Shop Drop Down */}
                <li>
                  <details>
                    <summary className='cursor-pointer hover:text-indigo-700'>Shop</summary>
                    <ul className='ml-4 mt-2 flex flex-col gap-2'>
                      <li className='hover:text-indigo-700 cursor-pointer'>Men</li>
                      <li className='hover:text-indigo-700 cursor-pointer'>Women</li>
                      <li>
                        <details>
                          <summary className='hover:text-indigo-700 cursor-pointer'>Accessories</summary>
                          <ul className='ml-4 mt-1 flex flex-col gap-1'>
                            <li className='hover:text-indigo-700 cursor-pointer'>Charger</li>
                            <li className='hover:text-indigo-700 cursor-pointer'>Cables</li>
                            <li className='hover:text-indigo-700 cursor-pointer'>Headphoness</li>
                          </ul>
                        </details>
                      </li>
                    </ul>
                  </details>
                </li>

                {/* Collection Dropdown */}
                <li>
                  <details>
                    <summary className='hover:text-indigo-700 cursor-pointer'>Collections</summary>
                    <ul className='ml-4 mt-2 flex flex-col gap-2'>
                      <li className='hover:text-indigo-700 cursor-pointer'>Essentials</li>
                      <li className='hover:text-indigo-700 cursor-pointer'>Streetwear</li>
                      <li className='hover:text-indigo-700 cursor-pointer'>Workwear</li>
                    </ul>
                  </details>
                </li>
                <li className='hover:text-indigo-700 cursor-pointer'>LookBook</li>
                <li className='hover:text-indigo-700 cursor-pointer'>Contact</li>

              </ul>

              <div className='mt-8 flex flex-col gap-4'>
                <input
                  type="text"
                  placeholder='Search....'
                  className='px-3 py-1 rounded-md text-black border border-gray-300 focus:outline-none focus:ring-1 
                    focus:ring-indigo-700' />
                <span  className='text-2xl cursor-pointer'><IoCartOutline 
                    className='text-gray-900 hover:text-indigo-700 text-2xl'/></span>
                <button className='px-6 py-3 bg-indigo-700 cursor-pointer rounded-full text-white 
                    font-semibold hover:bg-indigo-800 transition duration-300'>Create an Account</button>
              </div>

            </div>


          </nav>
        )
      }


      {/* Search and cart and create an account  */}
      <div className='hidden lg:flex items-center gap-4'>
        <input
          type="text"
          placeholder='Search....'
          className='px-3 py-1 rounded-md text-black border border-gray-300 focus:outline-none focus:ring-1 focus:ring-indigo-700' />
        <div  className='relative cursor-pointer inline-flex group'>
          <Link to="/cart">
          <IoCartOutline className='text-gray-900 group-hover:text-indigo-700 text-3xl' />
          <span className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/4 bg-indigo-700 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-white">
            {state.cart.qty}
          </span></Link>
        </div>
        <button className='px-6 py-3 bg-indigo-700 cursor-pointer rounded-full text-white 
          font-semibold hover:bg-indigo-800 transition duration-300'>Create an Account</button>
      </div>

    </header>
  )
}

export default Header
