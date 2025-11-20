import React, { createContext, useContext, useState } from 'react';
import { Product, CartItem, User } from '../types';
import { MOCK_PRODUCTS } from '../services/mockData';

interface AddToCartOptions {
  color?: string;
  size?: string;
  storage?: string;
  ram?: string;
}

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product, options?: AddToCartOptions) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: () => void;
  cartTotal: number;
  cartCount: number;
  user: User | null;
  login: (name: string) => void;
  logout: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);

  const generateCartItemId = (product: Product, options: AddToCartOptions) => {
    const parts = [product.id];
    if (options.color) parts.push(options.color);
    if (options.size) parts.push(options.size);
    if (options.storage) parts.push(options.storage);
    if (options.ram) parts.push(options.ram);
    return parts.join('-');
  };

  const addToCart = (product: Product, options: AddToCartOptions = {}) => {
    const currentProduct = products.find(p => p.id === product.id);
    if (!currentProduct || currentProduct.stock <= 0) {
        alert("Sorry, this item is out of stock!");
        return;
    }

    // Apply defaults if not provided but available
    const finalOptions = {
        color: options.color || (product.colors ? product.colors[0] : undefined),
        size: options.size || (product.sizes ? product.sizes[0] : undefined),
        storage: options.storage || (product.storage ? product.storage[0] : undefined),
        ram: options.ram || (product.ram ? product.ram[0] : undefined),
    };

    const cartItemId = generateCartItemId(product, finalOptions);

    setCart(prev => {
      const existing = prev.find(item => item.cartItemId === cartItemId);
      if (existing) {
        if (existing.quantity >= currentProduct.stock) {
             alert(`Only ${currentProduct.stock} items available in stock.`);
             return prev;
        }
        return prev.map(item => 
          item.cartItemId === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { 
          ...product, 
          quantity: 1, 
          cartItemId,
          selectedColor: finalOptions.color,
          selectedSize: finalOptions.size,
          selectedStorage: finalOptions.storage,
          selectedRam: finalOptions.ram
      }];
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity < 1) return;
    
    const cartItem = cart.find(item => item.cartItemId === cartItemId);
    if (!cartItem) return;
    
    const currentProduct = products.find(p => p.id === cartItem.id);
    if (!currentProduct) return;

    if (quantity > currentProduct.stock) {
        alert(`Only ${currentProduct.stock} items available in stock.`);
        return;
    }

    setCart(prev => prev.map(item => 
      item.cartItemId === cartItemId ? { ...item, quantity } : item
    ));
  };

  const clearCart = () => setCart([]);

  const placeOrder = () => {
    setProducts(prevProducts => {
      return prevProducts.map(p => {
        // Find all cart items that correspond to this product ID
        const relevantCartItems = cart.filter(c => c.id === p.id);
        const totalOrdered = relevantCartItems.reduce((sum, item) => sum + item.quantity, 0);
        
        if (totalOrdered > 0) {
          const newStock = Math.max(0, p.stock - totalOrdered);
          return { ...p, stock: newStock };
        }
        return p;
      });
    });
    clearCart();
  };

  const login = (name: string) => setUser({ name, email: `${name.toLowerCase()}@example.com` });
  const logout = () => setUser(null);

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider value={{ 
      products, cart, addToCart, removeFromCart, updateQuantity, clearCart, placeOrder,
      cartTotal, cartCount, user, login, logout 
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within a StoreProvider');
  return context;
};