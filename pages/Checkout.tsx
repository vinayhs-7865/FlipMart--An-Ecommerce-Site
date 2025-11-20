import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, CreditCard, Loader2, Lock } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, cartTotal, placeOrder, user } = useStore();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (cart.length === 0 && !isSuccess) {
      navigate('/');
    }
  }, [cart, isSuccess, navigate]);

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate gateway delay
    setTimeout(() => {
      setIsProcessing(false);
      placeOrder(); // Updates stock and clears cart
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
             <CheckCircle size={40} className="text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Placed!</h2>
          <p className="text-gray-600 mb-6">Thank you {user?.name || 'Guest'}, your order has been successfully placed.</p>
          <button onClick={() => navigate('/')} className="bg-primary text-white px-6 py-2 rounded font-bold hover:bg-blue-600 w-full">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
         <div className="md:col-span-2 space-y-4">
            {/* Login Step (Simplified) */}
            <div className="bg-white p-4 shadow-sm rounded-sm">
               <div className="flex items-center gap-4">
                  <span className="bg-gray-200 text-primary px-2 rounded-sm text-sm font-bold">1</span>
                  <div>
                     <h3 className="text-gray-500 font-bold uppercase text-sm">Login</h3>
                     <div className="flex items-center gap-2 mt-1">
                        <span className="font-medium text-gray-900">{user?.name || 'Guest User'}</span>
                        <span className="text-sm text-gray-500">+1 234 567 8900</span>
                     </div>
                  </div>
                  <button className="ml-auto border border-gray-300 text-primary font-medium text-sm px-4 py-1 rounded-sm hover:bg-gray-50">CHANGE</button>
               </div>
            </div>

            {/* Address Step (Static) */}
            <div className="bg-white p-4 shadow-sm rounded-sm">
              <div className="flex items-center gap-4">
                 <span className="bg-gray-200 text-primary px-2 rounded-sm text-sm font-bold">2</span>
                 <div className="flex-1">
                    <h3 className="text-gray-500 font-bold uppercase text-sm">Delivery Address</h3>
                    <p className="text-sm font-medium mt-1 text-gray-900">Home - 123, Tech Park, Silicon Valley, CA</p>
                 </div>
                 <button className="ml-auto border border-gray-300 text-primary font-medium text-sm px-4 py-1 rounded-sm hover:bg-gray-50">CHANGE</button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white p-4 shadow-sm rounded-sm">
               <div className="flex items-center gap-4">
                 <span className="bg-gray-200 text-primary px-2 rounded-sm text-sm font-bold">3</span>
                 <div className="flex-1">
                    <h3 className="text-gray-500 font-bold uppercase text-sm">Order Summary</h3>
                    <p className="text-sm font-medium mt-1 text-gray-900">{cart.length} Items</p>
                 </div>
                 <button className="ml-auto border border-gray-300 text-primary font-medium text-sm px-4 py-1 rounded-sm hover:bg-gray-50">CONTINUE</button>
               </div>
            </div>

             {/* Payment Options */}
             <div className="bg-white shadow-sm rounded-sm overflow-hidden">
                <div className="bg-primary text-white p-4 flex items-center gap-4">
                   <span className="bg-white text-primary px-2 rounded-sm text-sm font-bold">4</span>
                   <h3 className="font-bold uppercase text-sm">Payment Options</h3>
                </div>
                
                <div className="p-4">
                   <div className="flex items-center gap-3 mb-4 p-3 border bg-blue-50 rounded">
                      <input type="radio" checked readOnly className="w-4 h-4 text-primary" />
                      <CreditCard size={20} className="text-gray-600" />
                      <span className="font-medium">Credit / Debit / ATM Card</span>
                   </div>

                   <div className="pl-8 space-y-4">
                      <input type="text" placeholder="Enter Card Number" className="w-full border p-3 rounded bg-white" disabled={isProcessing} />
                      <div className="flex gap-4">
                         <input type="text" placeholder="Valid Thru" className="w-1/2 border p-3 rounded bg-white" disabled={isProcessing} />
                         <input type="text" placeholder="CVV" className="w-1/2 border p-3 rounded bg-white" disabled={isProcessing} />
                      </div>
                      <button 
                        onClick={handlePayment}
                        disabled={isProcessing}
                        className="bg-[#fb641b] text-white w-48 py-3 font-bold rounded-sm shadow hover:bg-[#f05c16] uppercase flex items-center justify-center gap-2"
                      >
                        {isProcessing ? <><Loader2 className="animate-spin" size={20} /> Processing</> : `Pay $${cartTotal}`}
                      </button>
                   </div>
                </div>
             </div>
         </div>

         {/* Price Summary Sidebar */}
         <div className="h-fit bg-white p-4 shadow-sm rounded-sm">
             <h3 className="text-gray-500 font-bold border-b pb-3 mb-4 uppercase text-sm">Price Details</h3>
             <div className="space-y-4 mb-4 text-gray-800">
                 <div className="flex justify-between">
                    <span>Price ({cart.length} items)</span>
                    <span>${cartTotal}</span>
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
              <div className="flex items-center gap-2 text-xs text-gray-500 mt-4 justify-center bg-gray-50 p-2 rounded">
                  <Lock size={12} /> Secure Payment
              </div>
         </div>
      </div>
    </div>
  );
};