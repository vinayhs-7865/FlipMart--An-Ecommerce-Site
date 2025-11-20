import React, { useState } from 'react';
import { ShoppingCart, Search, User, Menu, X, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { LoginModal } from './LoginModal';

export const Navbar: React.FC = () => {
  const { cartCount, user, logout } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <>
      <nav className="bg-primary text-white sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <span className="font-bold text-xl italic tracking-tighter">FlipMart</span>
              <div className="flex flex-col text-[10px] leading-none text-yellow-300">
                <span>Explore</span>
                <span className="flex items-center gap-0.5 font-bold">Plus <Sparkles size={10} /></span>
              </div>
            </div>

            {/* Desktop Search */}
            <div className="hidden md:block flex-1 max-w-2xl mx-8">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Search for products, brands and more"
                  className="w-full py-2 px-4 pr-10 rounded-sm text-gray-800 focus:outline-none shadow-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute right-0 top-0 h-full px-3 text-primary">
                  <Search size={20} />
                </button>
              </form>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8 font-medium">
              {user ? (
                <div className="relative group cursor-pointer h-16 flex items-center">
                  <span className="flex items-center gap-1 font-bold">
                     {user.name}
                     <User size={16} />
                  </span>
                  <div className="absolute right-0 top-16 mt-0 w-60 bg-white text-gray-800 rounded-b shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 border-t border-gray-200">
                    <div className="p-3 border-b flex items-center gap-2 bg-gray-50">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <div className="text-sm font-bold">Hello, {user.name}</div>
                            <div className="text-xs text-gray-500">{user.email}</div>
                        </div>
                    </div>
                    <div className="py-2">
                        <Link to="/" className="block w-full text-left px-4 py-2.5 hover:bg-gray-50 text-sm">My Profile</Link>
                        <Link to="/" className="block w-full text-left px-4 py-2.5 hover:bg-gray-50 text-sm">Orders</Link>
                        <Link to="/" className="block w-full text-left px-4 py-2.5 hover:bg-gray-50 text-sm">Wishlist</Link>
                        <Link to="/" className="block w-full text-left px-4 py-2.5 hover:bg-gray-50 text-sm">Coupons</Link>
                    </div>
                    <div className="border-t py-2">
                        <button onClick={logout} className="block w-full text-left px-4 py-2.5 hover:bg-gray-50 text-sm text-red-600 font-medium">Logout</button>
                    </div>
                  </div>
                </div>
              ) : (
                <button onClick={() => setIsLoginOpen(true)} className="bg-white text-primary px-8 py-1 rounded-sm font-bold hover:bg-gray-100 transition shadow-sm">
                  Login
                </button>
              )}
              
              <div className="cursor-pointer hover:text-gray-200 transition">Become a Seller</div>
              
              <div className="relative cursor-pointer group h-16 flex items-center">
                 <span>More</span>
                 <div className="absolute right-0 top-16 w-48 bg-white text-gray-800 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 border-t">
                    <div className="py-2">
                        <div className="px-4 py-2 hover:bg-gray-50 text-sm">Notification Preferences</div>
                        <div className="px-4 py-2 hover:bg-gray-50 text-sm">24x7 Customer Care</div>
                        <div className="px-4 py-2 hover:bg-gray-50 text-sm">Advertise</div>
                        <div className="px-4 py-2 hover:bg-gray-50 text-sm">Download App</div>
                    </div>
                 </div>
              </div>

              <Link to="/cart" className="flex items-center gap-2 cursor-pointer hover:text-gray-200 transition">
                <div className="relative">
                  <ShoppingCart size={20} />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center border border-primary">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span className="font-bold">Cart</span>
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center gap-4">
              <Link to="/cart" className="relative">
                 <ShoppingCart size={24} />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center border border-primary">
                      {cartCount}
                    </span>
                  )}
              </Link>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
          
          {/* Mobile Search */}
          <div className="md:hidden pb-3">
               <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Search for products"
                  className="w-full py-2 px-4 rounded-sm text-gray-800 focus:outline-none shadow-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute right-2 top-2 text-primary">
                  <Search size={20} />
                </button>
              </form>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-white text-gray-800 absolute w-full shadow-lg z-50 animate-in slide-in-from-top-5">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
               {user ? (
                 <div className="block px-3 py-2 font-bold border-b bg-primary text-white -mx-2 px-5 mb-2">Hello, {user.name}</div>
               ) : (
                 <button onClick={() => { setIsLoginOpen(true); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-2 font-bold text-primary bg-blue-50 mb-2">Login & Signup</button>
               )}
              <Link to="/" className="block px-3 py-2 hover:bg-gray-100 font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/cart" className="block px-3 py-2 hover:bg-gray-100 font-medium" onClick={() => setIsMenuOpen(false)}>Cart</Link>
              <div className="block px-3 py-2 hover:bg-gray-100 font-medium">My Account</div>
              <div className="block px-3 py-2 hover:bg-gray-100 font-medium">Orders</div>
               {user && (
                   <button onClick={() => { logout(); setIsMenuOpen(false); }} className="block w-full text-left px-3 py-2 text-red-500 border-t mt-2 pt-3 font-medium">Logout</button>
               )}
            </div>
          </div>
        )}
      </nav>
      
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
};