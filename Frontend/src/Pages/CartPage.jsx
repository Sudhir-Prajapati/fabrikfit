import React, { useEffect } from 'react';
import { Trash2, Plus, Minus, ChevronLeft, CreditCard, Link, ShoppingBag } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { quentityDecrease, quentityIncrease, removeFromCart, totalAmount } from '../ReduxStore/cartSlice';

const CartPageUI = () => {

  const items = useSelector((state) => state)
  console.log("cartItems : ", items);
  const cartItems = items.cart.cart
  const totoalAmount = items.cart.totalAmount
  const qty = items.cart.qty
  const totalTex = (qty * 5);


  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(totalAmount())
  }, [cartItems])

  return (
    <div className="bg-gray-50 min-h-screen p-4 md:p-10 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto">

        {/* Header Section */}
        <header className="mb-10 text-center md:text-left">
          <NavLink to={-1} >
            <div className="flex items-center justify-center md:justify-start gap-2 text-gray-500 mb-2 cursor-pointer hover:text-black transition">
              <ChevronLeft size={18} />
              <span className="text-sm font-medium">Continue Shopping</span>
            </div></NavLink>
          <h1 className="text-4xl font-extrabold tracking-tight">Shopping Cart</h1>
        </header>

        {/* Left Column: Cart Items (8 Cols) */}
        {
          qty < 1 && (

            <div className="flex flex-col items-center justify-center py-24 px-4 text-center bg-white rounded-[2.5rem] border-2 border-dashed border-gray-100 shadow-sm">
              <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                <ShoppingBag size={40} className="text-blue-500" />
              </div>
              <h2 className="text-3xl font-extrabold text-slate-800 mb-3">Your cart is feeling lonely</h2>
              <p className="text-gray-500 max-w-xs mb-10 leading-relaxed">
                Add some items to your cart and make it happy! Your future favorites are just a click away.
              </p>
              <NavLink
                to="/"
                className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold hover:bg-black transition-all shadow-lg shadow-slate-200 active:scale-95"
              >
                Explore Collection
              </NavLink>
            </div>)
        }
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-6">
            {qty >= 1 && cartItems.map((item) => (

              <div key={item.id} className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-6">

                {/* Product Image */}
                <div className="w-32 h-32 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0 border border-gray-50">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                {/* Product Details */}
                <div className="flex-1 w-full">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold text-slate-800">{item.name}</h3>
                    <button className="text-gray-300 hover:text-red-500 p-1 transition" onClick={() => { dispatch(removeFromCart(item.id)) }}>
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="flex gap-4 text-sm text-gray-500 mb-6">
                    <span>Size: <b className="text-slate-700">{item.size}</b></span>
                    <span>Color: <b className="text-slate-700">{item.color}</b></span>
                  </div>

                  <div className="flex justify-between items-center">
                    {/* Modern Quantity Selector */}
                    <div className="flex items-center bg-gray-50 rounded-full border border-gray-200 p-1">
                      <button onClick={() => dispatch(quentityDecrease(item.id))} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition text-gray-600">
                        <Minus size={14} />
                      </button>
                      <span className="w-10 text-center font-bold text-sm">{item.quentity}</span>
                      <button onClick={() => dispatch(quentityIncrease(item.id))} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white hover:shadow-sm transition text-gray-600">
                        <Plus size={14} />
                      </button>
                    </div>

                    {/* Item Total Price */}
                    <p className="text-xl font-black text-slate-900">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Order Summary (4 Cols) */}
          {
            qty >= 1 && (

              <aside className="lg:col-span-4">
                <div className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100 sticky top-10">
                  <h2 className="text-2xl font-bold mb-8">Summary</h2>

                  <div className="space-y-4 text-sm border-b border-gray-100 pb-8">
                    <div className="flex justify-between text-gray-500">
                      <span>Subtotal</span>
                      <span className="font-bold text-slate-800">{totoalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>Delivery</span>
                      <span className="font-bold text-green-600">Free</span>
                    </div>
                    <div className="flex justify-between text-gray-500">
                      <span>Tax</span>
                      <span className="font-bold text-slate-800">${totalTex}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center py-6">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-3xl font-black text-blue-600">${(totoalAmount + totalTex).toFixed(2)}</span>
                  </div>

                  {/* Payment Method UI */}
                  <div className="space-y-3 mb-8">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Select Payment Method</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="border-2 border-blue-500 rounded-xl p-3 flex flex-col items-center justify-center bg-blue-50/30 cursor-pointer">
                        <CreditCard size={20} className="text-blue-600 mb-1" />
                        <span className="text-[10px] font-bold">CARD</span>
                      </div>
                      <div className="border border-gray-200 rounded-xl p-3 flex flex-col items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition cursor-pointer">
                        <span className="text-[10px] font-black italic text-blue-800">PayPal</span>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-black transition-all shadow-lg shadow-slate-200 active:scale-[0.98]">
                    Checkout Now
                  </button>

                  {/* <div className="mt-6 flex items-center justify-center gap-2 text-gray-400">
                <span className="text-[11px] font-medium italic">Secure SSL Encryption</span>
              </div> */}
                </div>
              </aside>

            )
          }


        </div>
      </div>
    </div>
  );
};

export default CartPageUI;