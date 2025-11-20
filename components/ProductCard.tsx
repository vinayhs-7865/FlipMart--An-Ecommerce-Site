import React from 'react';
import { Heart, Star, Check } from 'lucide-react';
import { Product } from '../types';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { cart, addToCart } = useStore();
  // Simple check: is any variant of this product in the cart?
  const isInCart = cart.some(item => item.id === product.id);
  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation
    if (!isOutOfStock) {
       // Adds with default options
       addToCart(product);
    }
  };

  return (
    <Link to={`/product/${product.id}`} className="group bg-white border border-gray-100 hover:shadow-[0_3px_16px_0_rgba(0,0,0,.11)] transition-shadow duration-300 rounded-lg overflow-hidden flex flex-col relative h-full">
      <div className="relative pt-[100%] overflow-hidden bg-white">
         <img 
           src={product.image} 
           alt={product.title} 
           loading="lazy"
           className={`absolute top-0 left-0 w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-300 ${isOutOfStock ? 'opacity-50 grayscale' : ''}`}
         />
         <button className="absolute top-3 right-3 text-gray-300 hover:text-red-500 z-10 transition-colors">
           <Heart size={18} fill="currentColor" className="bg-white rounded-full" />
         </button>
         
         {isOutOfStock && (
             <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/90 text-red-600 text-xs font-bold px-3 py-1 rounded border border-red-200 z-20 whitespace-nowrap">
                 OUT OF STOCK
             </div>
         )}
      </div>
      
      <div className="p-3 flex-1 flex flex-col">
        <div className="text-xs text-gray-400 mb-1">{product.category}</div>
        <h3 className="text-sm font-medium text-gray-900 line-clamp-2 group-hover:text-primary leading-snug h-10 mb-1">{product.title}</h3>
        
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-green-700 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-sm flex items-center gap-0.5">
            {product.rating} <Star size={8} fill="white" />
          </span>
          <span className="text-xs text-gray-500 font-medium">({product.reviews})</span>
        </div>

        <div className="flex items-center gap-2 mb-1">
          <span className="text-base font-bold text-gray-900">${product.price}</span>
          <span className="text-xs text-gray-500 line-through">${product.originalPrice}</span>
          <span className="text-xs text-green-600 font-bold">{product.discount}</span>
        </div>
        
        {product.price > 50 && (
            <div className="text-[10px] text-gray-500 mb-2">Free delivery</div>
        )}
        
        {/* Variant Badges */}
        <div className="flex gap-1 mb-2 overflow-hidden h-4">
            {product.colors && product.colors.length > 1 && (
                <span className="text-[10px] text-gray-500 bg-gray-100 px-1 rounded">{product.colors.length} Colors</span>
            )}
            {product.sizes && product.sizes.length > 0 && (
                <span className="text-[10px] text-gray-500 bg-gray-100 px-1 rounded">Sizes Available</span>
            )}
        </div>

        {/* Quick Add Button (Visible on hover or always on mobile) */}
        <div className="mt-auto pt-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            {isOutOfStock ? (
                <button 
                  className="w-full py-1.5 rounded bg-gray-200 text-gray-500 text-xs font-bold flex items-center justify-center gap-1 cursor-not-allowed"
                  onClick={(e) => e.preventDefault()}
                >
                   Sold Out
                </button>
            ) : isInCart ? (
                <button 
                  className="w-full py-1.5 rounded bg-green-600 text-white text-xs font-bold flex items-center justify-center gap-1 cursor-default"
                  onClick={(e) => e.preventDefault()}
                >
                   <Check size={14} /> Added to Cart
                </button>
            ) : (
                <button 
                  onClick={handleAddToCart}
                  className="w-full py-1.5 rounded border border-primary text-primary hover:bg-primary hover:text-white transition-colors text-xs font-bold uppercase"
                >
                  Add to Cart
                </button>
            )}
        </div>
      </div>
    </Link>
  );
};