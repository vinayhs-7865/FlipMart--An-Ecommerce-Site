import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { SearchResults } from './pages/SearchResults';
import { AIChat } from './components/AIChat';

const Footer = () => (
  <footer className="bg-[#172337] text-white py-12 text-sm border-t border-gray-700">
    <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h4 className="text-gray-400 text-xs uppercase font-bold mb-4">About</h4>
        <ul className="space-y-2">
          <li className="hover:underline cursor-pointer">Contact Us</li>
          <li className="hover:underline cursor-pointer">About Us</li>
          <li className="hover:underline cursor-pointer">Careers</li>
          <li className="hover:underline cursor-pointer">Corporate Information</li>
        </ul>
      </div>
      <div>
        <h4 className="text-gray-400 text-xs uppercase font-bold mb-4">Help</h4>
        <ul className="space-y-2">
          <li className="hover:underline cursor-pointer">Payments</li>
          <li className="hover:underline cursor-pointer">Shipping</li>
          <li className="hover:underline cursor-pointer">Cancellation & Returns</li>
          <li className="hover:underline cursor-pointer">FAQ</li>
        </ul>
      </div>
      <div>
        <h4 className="text-gray-400 text-xs uppercase font-bold mb-4">Policy</h4>
        <ul className="space-y-2">
          <li className="hover:underline cursor-pointer">Return Policy</li>
          <li className="hover:underline cursor-pointer">Terms Of Use</li>
          <li className="hover:underline cursor-pointer">Security</li>
          <li className="hover:underline cursor-pointer">Privacy</li>
        </ul>
      </div>
      <div className="border-l border-gray-600 pl-8">
         <h4 className="text-gray-400 text-xs uppercase font-bold mb-4">Mail Us:</h4>
         <p className="leading-relaxed">
           FlipMart Internet Private Limited,<br/>
           Buildings Alyssa, Begonia &<br/>
           Clove Embassy Tech Village,<br/>
           Outer Ring Road, Devarabeesanahalli Village,<br/>
           Bengaluru, 560103,<br/>
           Karnataka, India
         </p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-600 flex flex-col md:flex-row justify-between items-center gap-4">
       <div className="flex items-center gap-2">
          <span className="font-bold italic text-lg">FlipMart</span>
          <span className="text-gray-400">© 2024-2025</span>
       </div>
       <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/payment-method_69e7ec.svg" alt="Payments" />
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <StoreProvider>
      <HashRouter>
        <div className="flex flex-col min-h-screen bg-[#f1f3f6] font-sans text-gray-900">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="*" element={<div className="p-10 text-center">Page Not Found</div>} />
            </Routes>
          </main>
          <AIChat />
          <Footer />
        </div>
      </HashRouter>
    </StoreProvider>
  );
};

export default App;