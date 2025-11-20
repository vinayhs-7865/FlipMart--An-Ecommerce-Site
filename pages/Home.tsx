import React from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { ChevronRight, Smartphone, Shirt, Armchair, Tv, Watch, Gamepad2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types';

const Categories = [
  { name: 'Mobiles', icon: <Smartphone size={24} /> },
  { name: 'Fashion', icon: <Shirt size={24} /> },
  { name: 'Electronics', icon: <Watch size={24} /> },
  { name: 'Home', icon: <Armchair size={24} /> },
  { name: 'Appliances', icon: <Tv size={24} /> },
  { name: 'Beauty & Toys', icon: <Gamepad2 size={24} /> },
];

interface SectionProps {
  title: string;
  category?: string;
  products: Product[];
  bgClass?: string;
  gradient?: string;
}

const ProductSection: React.FC<SectionProps> = ({ title, category, products, bgClass = "bg-white", gradient = "from-blue-500 to-blue-600" }) => {
  const navigate = useNavigate();
  
  if (!products || products.length === 0) return null;

  const handleViewAll = () => {
      if (category) {
          navigate(`/search?category=${encodeURIComponent(category)}`);
      } else {
          navigate(`/search?q=${encodeURIComponent(title)}`);
      }
  };

  return (
    <div className={`max-w-7xl mx-auto px-2 sm:px-4 mb-4`}>
      <div className={`${bgClass} p-4 rounded-sm shadow-sm flex flex-col md:flex-row gap-4`}>
         {/* Section Header - Desktop (Left Side) */}
         <div className={`hidden md:flex flex-col justify-between w-56 min-w-[14rem] text-center items-center py-8 px-4 bg-gradient-to-b ${gradient} rounded shadow-inner`}>
             <div className="z-10 flex flex-col items-center h-full justify-center">
                <h2 className="text-3xl font-bold text-white mb-6 leading-tight drop-shadow-md">{title}</h2>
                <button 
                  onClick={handleViewAll}
                  className="bg-white text-primary text-sm font-bold px-6 py-2 rounded-sm shadow-lg hover:shadow-xl hover:scale-105 transition-all transform"
                >
                  VIEW ALL
                </button>
             </div>
         </div>
         
         {/* Mobile Header */}
         <div className="md:hidden flex justify-between items-center border-b pb-2">
             <h2 className="text-lg font-bold text-gray-800">{title}</h2>
             <span 
               onClick={handleViewAll}
               className="text-primary cursor-pointer flex items-center text-sm font-medium"
             >
               See All <ChevronRight size={16} />
             </span>
         </div>

         {/* Product Slider */}
         <div className="flex-1 overflow-x-auto scrollbar-hide pb-2 flex items-center">
            <div className="flex gap-4">
              {products.slice(0, 10).map(product => (
                 <div key={product.id} className="min-w-[180px] max-w-[180px]">
                    <ProductCard product={product} />
                 </div>
              ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { products } = useStore();

  const electronics = products.filter(p => p.category === 'Electronics');
  const fashion = products.filter(p => p.category === 'Fashion');
  const mobiles = products.filter(p => p.category === 'Mobiles');
  const home = products.filter(p => p.category === 'Home');
  const appliances = products.filter(p => p.category === 'Appliances');
  const beautyToys = products.filter(p => p.category === 'Beauty & Toys');

  return (
    <div className="min-h-screen pb-20 bg-[#f1f3f6]">
      {/* Categories Bar */}
      <div className="bg-white shadow-sm mb-3">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between md:justify-evenly overflow-x-auto scrollbar-hide gap-4">
          {Categories.map((cat) => (
            <div 
              key={cat.name} 
              onClick={() => navigate(`/search?category=${encodeURIComponent(cat.name)}`)}
              className="flex flex-col items-center gap-1 cursor-pointer min-w-[64px] group"
            >
              <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center text-gray-600 group-hover:text-primary group-hover:bg-blue-50 transition border border-transparent group-hover:border-blue-100">
                {cat.icon}
              </div>
              <span className="text-xs font-bold text-gray-700 group-hover:text-primary text-center whitespace-nowrap">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Slider */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 mb-4">
        <div className="relative h-40 md:h-72 bg-gradient-to-r from-[#2874f0] to-[#1e57b8] rounded-sm overflow-hidden shadow-sm flex items-center px-6 md:px-16 cursor-pointer" onClick={() => navigate('/search?q=deals')}>
          <div className="text-white z-10 max-w-lg">
            <h1 className="text-2xl md:text-5xl font-bold mb-2">Big GenAI Sale</h1>
            <p className="text-blue-100 mb-4 text-sm md:text-lg">Powered by Gemini AI. Personalized deals just for you.</p>
            <span className="bg-white text-[#2874f0] px-6 py-2 rounded-sm font-bold shadow hover:bg-gray-100 transition inline-block">
              Shop Now
            </span>
          </div>
          <img 
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=800&q=80" 
            className="absolute right-0 top-0 h-full w-2/3 object-cover opacity-40 mask-image-gradient" 
            alt="Hero" 
            style={{maskImage: 'linear-gradient(to right, transparent, black)'}}
          />
        </div>
      </div>

      {/* Sections */}
      <ProductSection title="Top Mobiles" category="Mobiles" products={mobiles} gradient="from-indigo-500 to-purple-600" />
      
      <ProductSection title="Best of Electronics" category="Electronics" products={electronics} gradient="from-blue-600 to-cyan-500" />

      {/* Grid Section for Fashion */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 mb-4">
          <div className="bg-white p-4 rounded-sm shadow-sm">
             <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-medium text-gray-800">Fashion Top Picks</h2>
                <button 
                  onClick={() => navigate('/search?category=Fashion')} 
                  className="bg-primary text-white text-sm px-4 py-2 rounded-sm shadow"
                >
                  VIEW ALL
                </button>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {fashion.slice(0, 10).map(p => (
                    <ProductCard key={p.id} product={p} />
                ))}
             </div>
          </div>
      </div>

      <ProductSection title="Home & Furniture" category="Home" products={home} gradient="from-orange-400 to-pink-500" />
      
      <div className="max-w-7xl mx-auto px-2 sm:px-4 mb-4 grid md:grid-cols-2 gap-4">
         <div className="bg-white p-4 rounded-sm shadow-sm">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
               <h2 className="text-lg font-medium text-gray-800">TVs & Appliances</h2>
               <span onClick={() => navigate('/search?category=Appliances')} className="text-primary cursor-pointer text-sm font-medium">See All</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
               {appliances.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
         </div>
         <div className="bg-white p-4 rounded-sm shadow-sm">
            <div className="flex justify-between items-center mb-4 border-b pb-2">
               <h2 className="text-lg font-medium text-gray-800">Beauty, Food, Toys & more</h2>
               <span onClick={() => navigate('/search?category=Beauty%20%26%20Toys')} className="text-primary cursor-pointer text-sm font-medium">See All</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
               {beautyToys.slice(0, 4).map(p => <ProductCard key={p.id} product={p} />)}
            </div>
         </div>
      </div>
    </div>
  );
};