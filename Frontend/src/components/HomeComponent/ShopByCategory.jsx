import React from 'react';
import { Truck, ArrowLeftRight, ShieldCheck } from 'lucide-react';
import { GiLoincloth } from "react-icons/gi";
import Reviews from './Reviews';
import { Facebook, Instagram, Twitter, Youtube, Send } from 'lucide-react';
import Footer from './Footer';

const categories = [
    { name: 'Men', img: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&q=80', color: 'bg-blue-600' },
    { name: 'Women', img: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&q=80', color: 'bg-purple-600' },
    { name: 'Accessories', img: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80', color: 'bg-red-600' },
    { name: 'Streetwear', img: 'https://img4.dhresource.com/webp/m/0x0/f3/albu/km/m/25/ceb8d6e7-652d-437e-990b-fa9840c86a2f.jpg', color: 'bg-zinc-900' },
    { name: 'Essentials', img: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80', color: 'bg-stone-600' },
    { name: 'Winter Fit', img: 'https://www.aloyoga.com/cdn/shop/articles/download_34_1.jpg?v=1669064038&width=1440   ', color: 'bg-emerald-600' },
];
const features = [
    {
      icon: <Truck className="w-8 h-8 text-indigo-600" />,
      title: "Free Shipping",
      desc: "On all orders above $99"
    },
    {
      icon: <GiLoincloth className="w-8 h-8 text-indigo-600"/>, // Using your emoji/icon request
      title: "Premium Fabric",
      desc: "100% ethically sourced"
    },
    {
      icon: <ArrowLeftRight className="w-8 h-8 text-indigo-600" />,
      title: "Easy Returns",
      desc: "30-day hassle-free policy"
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-indigo-600" />,
      title: "Secure Payments",
      desc: "SSL encrypted checkout"
    }
  ];

  const 

const ShopByCategory = () => {
    return (
        <>
            <section className="py-16 px-4 max-w-7xl mx-auto bg-white">
                {/* Title Section */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 uppercase tracking-tight">
                        Shop By Category
                    </h2>
                    <div className="h-1 w-20 bg-indigo-600 mx-auto mt-2"></div>
                </div>

                {/* Categories Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {categories.map((cat, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-xl cursor-pointer aspect-[4/5] shadow-md transition-all duration-300 hover:shadow-xl"
                        >
                            {/* Background Image */}
                            <img
                                src={cat.img}
                                alt={cat.name}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />

                            {/* Content */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                                <h3 className="text-white text-xl font-bold drop-shadow-lg mb-2">
                                    {cat.name}
                                </h3>
                                <button className="bg-white/90 text-black text-xs font-semibold px-4 py-2 rounded-full transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-1" >
                                    Explore <span>→</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
            <section className="relative w-full max-w-[1300px] mx-auto px-4 py-20">
                <div className="relative group overflow-hidden rounded-[2.5rem] bg-[#0f1115] flex flex-col md:flex-row items-center min-h-[500px]">

                    {/* LEFT CONTENT: Text & CTA */}
                    <div className="relative z-20 w-full md:w-3/5 p-8 md:p-20 flex flex-col items-start justify-center">
                        {/* Badge */}
                        <span className="flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-white text-xs font-medium tracking-[0.2em] uppercase">
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                            Season Clearance
                        </span>

                        <h2 className="text-5xl md:text-8xl font-black text-white leading-none mb-6">
                            WINTER <br />
                            <span className="text-indigo-500 italic">SALE.</span>
                        </h2>

                        <div className="flex items-center gap-6 mb-10">
                            <div className="text-6xl font-outline font-bold text-transparent border-white stroke-white"
                                style={{ WebkitTextStroke: '1px rgba(255,255,255,0.3)' }}>
                                40%
                            </div>
                            <p className="text-zinc-400 max-w-[280px] text-sm md:text-base leading-relaxed">
                                Limited drop of premium heavyweight hoodies and outerwear. Once it's gone, it's gone.
                            </p>
                        </div>

                        <button className="group relative flex items-center gap-4 bg-indigo-600 hover:bg-indigo-500 text-white px-10 py-5 rounded-full transition-all duration-300 overflow-hidden shadow-[0_0_40px_rgba(79,70,229,0.3)]">
                            <span className="relative z-10 font-bold uppercase tracking-wider">Shop The Drop</span>
                            <div className="relative z-10 bg-white/20 p-2 rounded-full group-hover:translate-x-2 transition-transform">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            </div>
                        </button>
                    </div>

                    {/* RIGHT CONTENT: High-Impact Image */}
                    <div className="relative w-full md:w-2/5 h-[400px] md:h-full self-stretch">
                        <div className="absolute inset-0 bg-gradient-to-r from-[#0f1115] via-transparent to-transparent z-10 md:block hidden" />
                        <img
                            src="https://images.unsplash.com/photo-1550928431-ee0ec6db30d3?auto=format&fit=crop&q=80"
                            alt="Streetwear Model"
                            className="w-full h-full object-cover object-center grayscale"
                        />
                        {/* Floating Tag */}
                        <div className="absolute bottom-10 right-10 z-20 hidden lg:block">
                            <div className="bg-white p-4 rounded-2xl shadow-2xl flex items-center gap-4">
                                <div className="bg-indigo-100 p-2 rounded-lg">🧵</div>
                                <div>
                                    <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-tight">Quality</p>
                                    <p className="text-xs font-black text-zinc-900">450GSM Cotton</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
            <section className="bg-white py-16 border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
                        {features.map((item, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center text-center group cursor-default"
                            >
                                {/* Icon Container */}
                                <div className="mb-4 p-4 rounded-2xl bg-gray-50 group-hover:bg-indigo-50 group-hover:scale-110 transition-all duration-300">
                                    {item.icon}
                                </div>

                                {/* Text */}
                                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-1">
                                    {item.title}
                                </h3>
                                <p className="text-xs text-gray-500 font-medium">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default ShopByCategory;