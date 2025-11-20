import React from 'react';
import { useStore } from '../context/StoreContext';
import { Minus, Plus, Trash2, ShieldCheck } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export const Cart: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useStore();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center bg-white p-4">
        <img src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png" alt="Empty Cart" className="w-64 mb-6" />
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Your cart is empty!</h2>
        <p className="text-gray-500 mb-6">Add items to it now.</p>
        <Link to="/" className="bg-primary text-white px-10 py-3 rounded-sm font-medium hover:bg-blue-600 shadow">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {/* Cart Items */}
        <div className="md:col-span-2 bg-white shadow-sm rounded-sm overflow-hidden">
           <div className="p-4 border-b bg-white">
             <h2 className="font-medium text-lg">My Cart ({cart.length})</h2>
           </div>
           
           <div>
             {cart.map(item => (
               <div key={item.cartItemId} className="p-6 border-b flex flex-col sm:flex-row gap-6 relative">
                  <div className="flex flex-col items-center gap-4">
                     <img src={item.image} alt={item.title} className="w-24 h-24 object-contain" />
                     
                     <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="w-7 h-7 rounded-full border flex items-center justify-center hover:bg-gray-100 disabled:opacity-50"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-8 text-center text-sm font-medium border px-2 py-0.5">{item.quantity}</span>
                        <button 
                           onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                           className="w-7 h-7 rounded-full border flex items-center justify-center hover:bg-gray-100"
                        >
                          <Plus size={14} />
                        </button>
                     </div>
                  </div>

                  <div className="flex-1">
                     <Link to={`/product/${item.id}`} className="font-medium text-gray-800 hover:text-primary cursor-pointer block">{item.title}</Link>
                     <p className="text-sm text-gray-500 mt-1">{item.category}</p>
                     
                     {/* Variants Display */}
                     <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-600">
                        {item.selectedSize && <span className="bg-gray-100 px-2 py-1 rounded">Size: {item.selectedSize}</span>}
                        {item.selectedColor && <span className="bg-gray-100 px-2 py-1 rounded">Color: {item.selectedColor}</span>}
                        {item.selectedStorage && <span className="bg-gray-100 px-2 py-1 rounded">{item.selectedStorage}</span>}
                        {item.selectedRam && <span className="bg-gray-100 px-2 py-1 rounded">{item.selectedRam} RAM</span>}
                     </div>
                     
                     <div className="flex items-center gap-3 mt-4">
                        <span className="text-lg font-bold text-gray-900">${item.price * item.quantity}</span>
                        {item.quantity > 1 && <span className="text-sm text-gray-500">(${item.price} each)</span>}
                     </div>

                     <button 
                       onClick={() => removeFromCart(item.cartItemId)} 
                       className="mt-4 font-bold text-sm text-gray-800 hover:text-primary uppercase flex items-center gap-1"
                     >
                       <Trash2 size={16} /> Remove
                     </button>
                  </div>
               </div>
             ))}
           </div>

           <div className="p-4 flex justify-end shadow-[0_-2px_10px_rgba(0,0,0,0.1)] sticky bottom-0 bg-white z-10">
              <button 
                onClick={() => navigate('/checkout')}
                className="bg-[#fb641b] text-white px-10 py-3 font-bold rounded-sm shadow hover:bg-[#f05c16] uppercase"
              >
                Place Order
              </button>
           </div>
        </div>

        {/* Price Details */}
        <div className="h-fit">
           <div className="bg-white shadow-sm rounded-sm p-4">
              <h3 className="text-gray-500 font-bold border-b pb-3 mb-4 uppercase text-sm">Price Details</h3>
              
              <div className="space-y-4 mb-4 text-gray-800">
                 <div className="flex justify-between">
                    <span>Price ({cart.length} items)</span>
                    <span>${cartTotal}</span>
                 </div>
                 <div className="flex justify-between">
                    <span>Discount</span>
                    <span className="text-green-600">- $0</span>
                 </div>
                 <div className="flex justify-between">
                    <span>Delivery Charges</span>
                    <span className="text-green-600">Free</span>
                 </div>
              </div>

              <div className="border-t border-dashed py-4 flex justify-between font-bold text-lg text-gray-900">
                 <span>Total Amount</span>
                 <span>${cartTotal}</span>
              </div>
              
              <div className="text-green-600 font-medium text-sm mt-2">
                 You will save more on this order with GenAI Coupons!
              </div>
           </div>
           
           <div className="mt-4 flex items-center gap-3 text-xs text-gray-500 justify-center">
              <ShieldCheck size={32} className="text-gray-400" />
              <span>Safe and Secure Payments. Easy returns. 100% Authentic products.</span>
           </div>
        </div>
      </div>
    </div>
  );
};