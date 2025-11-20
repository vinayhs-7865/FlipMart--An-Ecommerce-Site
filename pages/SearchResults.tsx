import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { ChevronDown, ChevronUp, Star, X } from 'lucide-react';

export const SearchResults: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';
  const category = searchParams.get('category');
  const { products } = useStore();

  // Initial filtering based on URL
  const baseProducts = useMemo(() => {
    let results = products;
    if (category) {
      results = results.filter(p => p.category === category);
    } else if (query) {
      results = results.filter(p => 
          p.title.toLowerCase().includes(query) || 
          p.category.toLowerCase().includes(query) ||
          p.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    return results;
  }, [query, category, products]);

  // Filter States
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number>(0);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    brand: true,
    price: true,
    rating: true
  });

  // Reset filters when query changes
  useEffect(() => {
    setPriceRange([0, 5000]);
    setSelectedBrands([]);
    setMinRating(0);
  }, [query, category]);

  // Derive available brands from the base result set
  const availableBrands = useMemo(() => {
    const brands = new Set<string>();
    baseProducts.forEach(p => {
        // Heuristic: 2nd tag is often the brand in mock data, or first word of title
        const brandTag = p.tags[1]; 
        if (brandTag) brands.add(brandTag.charAt(0).toUpperCase() + brandTag.slice(1));
    });
    return Array.from(brands).sort();
  }, [baseProducts]);

  // Apply active filters
  const filteredProducts = useMemo(() => {
    return baseProducts.filter(p => {
      const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      const matchesRating = p.rating >= minRating;
      
      let matchesBrand = true;
      if (selectedBrands.length > 0) {
          // Check if any selected brand is in the product's tags
          matchesBrand = selectedBrands.some(b => p.tags.includes(b.toLowerCase()));
      }

      return matchesPrice && matchesRating && matchesBrand;
    });
  }, [baseProducts, priceRange, minRating, selectedBrands]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({...prev, [section]: !prev[section]}));
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const title = category || (query ? `Search results for "${query}"` : 'All Products');

  return (
    <div className="min-h-screen bg-gray-100">
       <div className="bg-white shadow-sm mb-2">
         <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4 text-sm text-gray-700">
            <Link to="/" className="hover:text-primary cursor-pointer">Home</Link>
            <span className="text-gray-400">/</span>
            <span className="font-bold text-primary capitalize">{title}</span>
         </div>
       </div>

       <div className="max-w-7xl mx-auto px-2 sm:px-4 flex gap-4">
          {/* Sidebar Filters */}
          <div className="hidden md:block w-64 bg-white p-4 shadow-sm min-h-[80vh] h-fit">
             <div className="flex justify-between items-center mb-4 border-b pb-2">
               <h3 className="text-lg font-medium">Filters</h3>
               {(selectedBrands.length > 0 || minRating > 0 || priceRange[0] > 0) && (
                 <span 
                   onClick={() => {setSelectedBrands([]); setMinRating(0); setPriceRange([0, 5000])}}
                   className="text-primary text-xs font-bold cursor-pointer hover:underline"
                 >
                   CLEAR ALL
                 </span>
               )}
             </div>
             
             {/* Price Filter */}
             <div className="mb-4 border-b pb-4">
               <div 
                 className="flex justify-between items-center cursor-pointer mb-2"
                 onClick={() => toggleSection('price')}
               >
                  <div className="text-xs font-bold text-gray-800 uppercase tracking-wide">Price</div>
                  {expandedSections['price'] ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
               </div>
               
               {expandedSections['price'] && (
                 <div className="px-2">
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input 
                              type="radio" 
                              name="price" 
                              checked={priceRange[1] === 5000 && priceRange[0] === 0}
                              onChange={() => setPriceRange([0, 5000])}
                              className="text-primary"
                            />
                            <span>Any Price</span>
                        </label>
                        <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input 
                              type="radio" 
                              name="price" 
                              checked={priceRange[1] === 50}
                              onChange={() => setPriceRange([0, 50])}
                            />
                            <span>Under $50</span>
                        </label>
                        <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input 
                              type="radio" 
                              name="price" 
                              checked={priceRange[0] === 50 && priceRange[1] === 200}
                              onChange={() => setPriceRange([50, 200])}
                            />
                            <span>$50 - $200</span>
                        </label>
                        <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input 
                              type="radio" 
                              name="price" 
                              checked={priceRange[0] === 200 && priceRange[1] === 500}
                              onChange={() => setPriceRange([200, 500])}
                            />
                            <span>$200 - $500</span>
                        </label>
                        <label className="flex items-center gap-2 text-sm cursor-pointer">
                            <input 
                              type="radio" 
                              name="price" 
                              checked={priceRange[0] === 500}
                              onChange={() => setPriceRange([500, 5000])}
                            />
                            <span>Over $500</span>
                        </label>
                    </div>
                 </div>
               )}
             </div>

             {/* Brand Filter */}
             {availableBrands.length > 0 && (
               <div className="mb-4 border-b pb-4">
                 <div 
                   className="flex justify-between items-center cursor-pointer mb-2"
                   onClick={() => toggleSection('brand')}
                 >
                    <div className="text-xs font-bold text-gray-800 uppercase tracking-wide">Brand</div>
                    {expandedSections['brand'] ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                 </div>
                 {expandedSections['brand'] && (
                    <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pl-1">
                      {availableBrands.map(brand => (
                        <label key={brand} className="flex items-center gap-2 text-sm cursor-pointer text-gray-700 hover:text-black">
                          <input 
                            type="checkbox" 
                            checked={selectedBrands.includes(brand)}
                            onChange={() => toggleBrand(brand)}
                            className="rounded text-primary focus:ring-primary"
                          />
                          <span>{brand}</span>
                        </label>
                      ))}
                    </div>
                 )}
               </div>
             )}
             
             {/* Rating Filter */}
             <div className="mb-4">
                 <div 
                   className="flex justify-between items-center cursor-pointer mb-2"
                   onClick={() => toggleSection('rating')}
                 >
                    <div className="text-xs font-bold text-gray-800 uppercase tracking-wide">Customer Ratings</div>
                    {expandedSections['rating'] ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                 </div>
                 {expandedSections['rating'] && (
                    <div className="space-y-2">
                        {[4, 3, 2, 1].map(rating => (
                           <label key={rating} className="flex items-center gap-2 text-sm cursor-pointer">
                              <input 
                                type="checkbox" 
                                checked={minRating === rating}
                                onChange={() => setMinRating(minRating === rating ? 0 : rating)}
                              />
                              <span className="flex items-center gap-1">
                                {rating} <Star size={10} fill="currentColor" className="text-gray-800" /> & above
                              </span>
                           </label>
                        ))}
                    </div>
                 )}
             </div>
          </div>

          {/* Results Grid */}
          <div className="flex-1 bg-white shadow-sm p-4 min-h-[80vh]">
             <div className="mb-4 pb-4 border-b flex flex-wrap gap-2 justify-between items-center">
                <h1 className="text-lg font-bold capitalize">
                  {title} 
                  <span className="text-gray-500 text-sm font-normal ml-2">({filteredProducts.length} items)</span>
                </h1>
                
                {/* Active Filters Chips */}
                <div className="flex flex-wrap gap-2">
                   {selectedBrands.map(b => (
                     <div key={b} className="bg-gray-200 text-xs px-2 py-1 rounded flex items-center gap-1">
                       {b} <X size={12} className="cursor-pointer" onClick={() => toggleBrand(b)} />
                     </div>
                   ))}
                   {minRating > 0 && (
                     <div className="bg-gray-200 text-xs px-2 py-1 rounded flex items-center gap-1">
                       {minRating}+ ★ <X size={12} className="cursor-pointer" onClick={() => setMinRating(0)} />
                     </div>
                   )}
                </div>

                <div className="hidden md:flex gap-6 text-sm">
                   <span className="font-bold text-primary border-b-2 border-primary pb-0.5 cursor-pointer">Popularity</span>
                   <span className="cursor-pointer hover:text-primary text-gray-600">Price -- Low to High</span>
                   <span className="cursor-pointer hover:text-primary text-gray-600">Price -- High to Low</span>
                   <span className="cursor-pointer hover:text-primary text-gray-600">Newest First</span>
                </div>
             </div>

             {filteredProducts.length > 0 ? (
               <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                 {filteredProducts.map(product => (
                   <ProductCard key={product.id} product={product} />
                 ))}
               </div>
             ) : (
               <div className="flex flex-col items-center justify-center py-20">
                 <img src="https://rukminim2.flixcart.com/www/800/800/promos/16/05/2019/d438a32e-765a-4d8b-b4a6-520b560971e8.png" alt="No Results" className="w-48 mb-6 opacity-50" />
                 <h2 className="text-xl font-medium text-gray-600 mb-2">Sorry, no results found!</h2>
                 <p className="text-gray-400 text-sm text-center max-w-xs">Please check the spelling or try searching for something else</p>
               </div>
             )}
          </div>
       </div>
    </div>
  );
};