import React from 'react';
import { Facebook, Instagram, Twitter, Youtube, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0f1115] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Top Section: 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black tracking-tighter">FABRIKFIT</h2>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs">
              Redefining urban apparel with premium fabrics and minimalist aesthetics. Elevate your daily fit with FabrikFit.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-zinc-800 rounded-full hover:bg-indigo-600 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-zinc-800 rounded-full hover:bg-indigo-600 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-zinc-800 rounded-full hover:bg-indigo-600 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-zinc-800 rounded-full hover:bg-indigo-600 transition-colors">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Shop */}
          <div>
            <h4 className="text-lg font-bold mb-6">Shop</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Men's Collection</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Women's Collection</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Accessories</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Limited Drops</a></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h4 className="text-lg font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Contact Us</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">FAQs</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Return Policy</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all">Shipping Info</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter Mini */}
          <div>
            <h4 className="text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-zinc-400 text-sm mb-4">Subscribe to get updates on new arrivals.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-indigo-500 hover:text-indigo-400">
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-xs font-medium uppercase tracking-widest">
          <p>© 2026 FabrikFit. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;