import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Star, ShoppingCart, Zap, Share2, Sparkles, AlertCircle, Minus, Plus } from 'lucide-react';
import { getSmartRecommendations } from '../services/geminiService';
import { Product } from '../types';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, cart, addToCart, updateQuantity } = useStore();
  const navigate = useNavigate();
  
  const product = products.find(p => p.id === id);
  
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [loadingRecs, setLoadingRecs] = useState(false);

  // Variant States
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedStorage, setSelectedStorage] = useState<string>('');
  const [selectedRam, setSelectedRam] = useState<string>('');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (product) {
      // Initialize defaults
      if (product.colors && product.colors.length > 0) setSelectedColor(product.colors[0]);
      if (product.sizes && product.sizes.length > 0) setSelectedSize(product.sizes[0]);
      if (product.storage && product.storage.length > 0) setSelectedStorage(product.storage[0]);
      if (product.ram && product.ram.length > 0) setSelectedRam(product.ram[0]);

      setLoadingRecs(true);
      getSmartRecommendations(product).then(jsonString => {
        try {
           const ids: string[] = JSON.parse(jsonString);
           const recs = products.filter(p => ids.includes(p.id));
           setRecommendations(recs);
        } catch (e) {
           console.error("Failed to parse recommendations", e);
        } finally {
           setLoadingRecs(false);
        }
      });
    }
  }, [product, id, products]);

  // Price Calculation Logic
  const priceDelta = useMemo(() => {
    if (!product) return 0;
    let delta = 0;
    
    // Storage Delta: +$50 for each tier above base
    if (product.storage && selectedStorage) {
        const idx = product.storage.indexOf(selectedStorage);
        if (idx > 0) delta += (idx * 50); 
    }
    
    // RAM Delta: +$40 for each tier above base
    if (product.ram && selectedRam) {
        const idx = product.ram.indexOf(selectedRam);
        if (idx > 0) delta += (idx * 40);
    }
    
    return delta;
  }, [product, selectedStorage, selectedRam]);

  if (!product) return <div className="p-10 text-center">Product not found</div>;

  const currentPrice = product.price + priceDelta;
  const currentOriginalPrice = product.originalPrice + priceDelta;

  // Find specific cart item matching selected variants
  const currentCartItem = cart.find(item => 
    item.id === product.id &&
    (!product.colors || item.selectedColor === selectedColor) &&
    (!product.sizes || item.selectedSize === selectedSize) &&
    (!product.storage || item.selectedStorage === selectedStorage) &&
    (!product.ram || item.selectedRam === selectedRam)
  );

  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = () => {
    if (!isOutOfStock) {
       addToCart({
           ...product,
           price: currentPrice,
           originalPrice: currentOriginalPrice
       }, {
           color: selectedColor,
           size: selectedSize,
           storage: selectedStorage,
           ram: selectedRam
       });
    }
  };

  const handleBuyNow = () => {
    if (!currentCartItem && !isOutOfStock) {
       handleAddToCart();
    }
    if (!isOutOfStock) {
       navigate('/cart');
    }
  };

  return (
    <div className="bg-white min-h-screen pb-12">
      <div className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-12 gap-8">
        {/* Left: Image & Actions */}
        <div className="md:col-span-5 sticky top-24 h-fit">
          <div className="border border-gray-200 rounded-lg p-4 flex justify-center bg-white relative group mb-4 overflow-hidden min-h-[300px]">
             <img src={product.image} alt={product.title} className={`max-h-96 object-contain transition-transform duration-500 group-hover:scale-105 ${isOutOfStock ? 'grayscale opacity-60' : ''}`} />
             <button className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 text-gray-500 hover:text-red-500 shadow-sm z-10">
                <Share2 size={20} />
             </button>
             {isOutOfStock && (
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="bg-white/90 text-red-600 text-xl font-bold px-6 py-2 border-2 border-red-600 transform -rotate-12 rounded shadow-lg">OUT OF STOCK</span>
                 </div>
             )}
          </div>
          
          {currentCartItem ? (
             <div className="flex gap-4">
                 <div className="flex-1 flex items-center justify-between border border-gray-300 rounded bg-white p-2">
                    <button 
                      onClick={() => updateQuantity(currentCartItem.cartItemId, currentCartItem.quantity - 1)}
                      className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                    >
                      <Minus size={20} />
                    </button>
                    <span className="font-bold text-xl">{currentCartItem.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(currentCartItem.cartItemId, currentCartItem.quantity + 1)}
                      className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
                    >
                      <Plus size={20} />
                    </button>
                 </div>
                 <button 
                   onClick={() => navigate('/cart')}
                   className="flex-1 bg-[#fb641b] hover:bg-[#f05c16] text-white font-bold py-4 rounded-sm shadow-md uppercase text-sm md:text-base transition"
                 >
                   Go to Cart
                 </button>
             </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
               <button 
                 onClick={handleAddToCart}
                 disabled={isOutOfStock}
                 className={`text-white font-bold py-4 rounded-sm shadow-md flex items-center justify-center gap-2 uppercase text-sm md:text-base transition ${isOutOfStock ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#ff9f00] hover:bg-[#f39700]'}`}
               >
                 <ShoppingCart size={20} fill="white" /> {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
               </button>
               <button 
                 onClick={handleBuyNow}
                 disabled={isOutOfStock}
                 className={`text-white font-bold py-4 rounded-sm shadow-md flex items-center justify-center gap-2 uppercase text-sm md:text-base transition ${isOutOfStock ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#fb641b] hover:bg-[#f05c16]'}`}
               >
                 <Zap size={20} fill="white" /> Buy Now
               </button>
            </div>
          )}
        </div>

        {/* Right: Details */}
        <div className="md:col-span-7">
          <div className="flex text-xs text-gray-500 gap-1 mb-2 items-center">
            <Link to="/" className="hover:text-primary">Home</Link> &gt; 
            <span onClick={() => navigate(`/search?category=${encodeURIComponent(product.category)}`)} className="hover:text-primary cursor-pointer">{product.category}</span> &gt; 
            <span className="truncate max-w-[200px]">{product.title}</span>
          </div>
          <h1 className="text-xl md:text-2xl font-medium text-gray-900 mb-2 leading-snug">{product.title}</h1>
          
          <div className="flex items-center gap-4 mb-4">
             <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1 shadow-sm">
               {product.rating} <Star size={10} fill="white" />
             </span>
             <span className="text-gray-500 font-medium text-sm">{product.reviews.toLocaleString()} Ratings & Reviews</span>
          </div>

          <div className="flex items-end gap-3 mb-6">
            <span className="text-3xl font-bold text-gray-900">${currentPrice}</span>
            <span className="text-gray-500 line-through text-lg">${currentOriginalPrice}</span>
            <span className="text-green-600 font-bold text-lg">{product.discount}</span>
          </div>

          {/* Variants Section */}
          <div className="space-y-4 mb-6">
             {/* Colors */}
             {product.colors && product.colors.length > 0 && (
                <div>
                   <h3 className="text-sm font-bold text-gray-500 mb-2">Color</h3>
                   <div className="flex flex-wrap gap-2">
                      {product.colors.map(color => (
                         <button
                           key={color}
                           onClick={() => setSelectedColor(color)}
                           className={`px-3 py-1 rounded text-sm font-medium border-2 transition ${
                               selectedColor === color ? 'border-primary text-primary bg-blue-50' : 'border-gray-200 text-gray-700 hover:border-gray-400'
                           }`}
                         >
                           {color}
                         </button>
                      ))}
                   </div>
                </div>
             )}

             {/* Sizes */}
             {product.sizes && product.sizes.length > 0 && (
                <div>
                   <h3 className="text-sm font-bold text-gray-500 mb-2">Size</h3>
                   <div className="flex flex-wrap gap-2">
                      {product.sizes.map(size => (
                         <button
                           key={size}
                           onClick={() => setSelectedSize(size)}
                           className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium border-2 transition ${
                               selectedSize === size ? 'border-primary text-primary bg-blue-50' : 'border-gray-200 text-gray-700 hover:border-gray-400'
                           }`}
                         >
                           {size}
                         </button>
                      ))}
                   </div>
                </div>
             )}

             {/* Storage */}
             {product.storage && product.storage.length > 0 && (
                <div>
                   <h3 className="text-sm font-bold text-gray-500 mb-2">Storage</h3>
                   <div className="flex flex-wrap gap-2">
                      {product.storage.map(storage => (
                         <button
                           key={storage}
                           onClick={() => setSelectedStorage(storage)}
                           className={`px-3 py-1 rounded text-sm font-medium border-2 transition ${
                               selectedStorage === storage ? 'border-primary text-primary bg-blue-50' : 'border-gray-200 text-gray-700 hover:border-gray-400'
                           }`}
                         >
                           {storage}
                         </button>
                      ))}
                   </div>
                </div>
             )}
             
             {/* RAM */}
             {product.ram && product.ram.length > 0 && (
                <div>
                   <h3 className="text-sm font-bold text-gray-500 mb-2">RAM</h3>
                   <div className="flex flex-wrap gap-2">
                      {product.ram.map(ram => (
                         <button
                           key={ram}
                           onClick={() => setSelectedRam(ram)}
                           className={`px-3 py-1 rounded text-sm font-medium border-2 transition ${
                               selectedRam === ram ? 'border-primary text-primary bg-blue-50' : 'border-gray-200 text-gray-700 hover:border-gray-400'
                           }`}
                         >
                           {ram}
                         </button>
                      ))}
                   </div>
                </div>
             )}
          </div>
          
          {/* Offers */}
          <div className="mb-6 space-y-3">
            <h3 className="font-bold text-sm mb-2 text-gray-800">Available offers</h3>
            <div className="flex items-start gap-3 text-sm text-gray-700">
               <img src="https://rukminim2.flixcart.com/www/36/36/promos/06/09/2016/c22c9fc4-0555-4460-8401-bf5c28d7ba29.png" className="w-5 h-5" alt="offer" />
               <span><span className="font-bold">Bank Offer</span> 5% Unlimited Cashback on FlipMart Axis Bank Credit Card <span className="text-blue-600 font-medium cursor-pointer">T&C</span></span>
            </div>
          </div>

          {/* Description */}
          <div className="border-t border-gray-200 pt-6 mb-8">
             <div className="flex items-center gap-2 mb-4">
                <h2 className="text-xl font-bold text-gray-800">Product Description</h2>
             </div>
             <div className="text-gray-700 leading-relaxed text-sm md:text-base border p-4 rounded-lg bg-gray-50">
                {product.description}
             </div>
          </div>
          
          {/* AI Recommendations */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 rounded-xl p-6">
             <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <Sparkles className="text-primary fill-current" size={20} />
                    <h2 className="text-lg font-bold text-gray-900">GenAI Smart Suggestions</h2>
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider bg-white border border-blue-200 px-2 py-1 rounded text-primary">Gemini Engine</span>
             </div>
             
             {loadingRecs ? (
                 <div className="flex space-x-4">
                    <div className="h-48 w-40 bg-white/50 rounded animate-pulse"></div>
                    <div className="h-48 w-40 bg-white/50 rounded animate-pulse"></div>
                 </div>
             ) : recommendations.length > 0 ? (
               <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                  {recommendations.map(rec => (
                      <div key={rec.id} className="min-w-[160px] w-[160px] bg-white p-3 rounded-lg border shadow-sm hover:shadow-md transition cursor-pointer" onClick={() => navigate(`/product/${rec.id}`)}>
                          <div className="h-24 w-full flex items-center justify-center mb-2">
                             <img src={rec.image} className="max-h-full max-w-full object-contain" alt={rec.title} />
                          </div>
                          <p className="text-xs font-medium line-clamp-2 mb-1 h-8 text-gray-700 hover:text-primary">{rec.title}</p>
                          <div className="flex items-center gap-2">
                             <span className="text-sm font-bold">${rec.price}</span>
                             <span className="text-[10px] text-green-600">{rec.discount}</span>
                          </div>
                      </div>
                  ))}
               </div>
             ) : (
               <p className="text-sm text-gray-600 flex items-center gap-2 bg-white p-3 rounded border border-dashed border-gray-300">
                  <AlertCircle size={16} /> No specific AI recommendations found for this item.
               </p>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};