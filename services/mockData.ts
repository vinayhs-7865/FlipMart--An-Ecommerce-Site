import { Product } from '../types';

// Curated, reliable Unsplash images for each category
const CATEGORY_IMAGES: Record<string, string[]> = {
  'Mobiles': [
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80', // Phone on desk
    'https://images.unsplash.com/photo-1598327105614-9aae9022a7c5?auto=format&fit=crop&w=600&q=80', // Google Pixel style
    'https://images.unsplash.com/photo-1592899671885-a747280bb093?auto=format&fit=crop&w=600&q=80', // Holding phone
    'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=600&q=80', // iPhone back
    'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=600&q=80', // iPhone dark
    'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=600&q=80', // Phone hand
    'https://images.unsplash.com/photo-1533228100845-08145b01de14?auto=format&fit=crop&w=600&q=80', // Android colorful
    'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=600&q=80'  // iPhone white
  ],
  'Electronics': [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80', // Headphones
    'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?auto=format&fit=crop&w=600&q=80', // Smartwatch
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80', // Laptop
    'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80', // Headphones 2
    'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80', // Laptop white
    'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=600&q=80', // Laptop dark
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80', // Gaming mouse
    'https://images.unsplash.com/photo-1593642632823-8f785667771b?auto=format&fit=crop&w=600&q=80'  // Monitor
  ],
  'Fashion': [
    'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80', // Model color
    'https://images.unsplash.com/photo-1529139574202-9188607bd589?auto=format&fit=crop&w=600&q=80', // Fashion BW
    'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80', // Shirt
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', // Red Shoes
    'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80', // Clothes
    'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80', // Clothes Rack
    'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=600&q=80', // T-shirt
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=600&q=80'  // Fashion girl
  ],
  'Home': [
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80', // Sofa
    'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80', // Chair
    'https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=600&q=80', // Bed
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80', // Modern Chair
    'https://images.unsplash.com/photo-1583847268964-b8bc40f9e13c?auto=format&fit=crop&w=600&q=80', // Decor
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80', // Living room
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=600&q=80', // Couch
    'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=600&q=80'  // Sofa 2
  ],
  'Appliances': [
    'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=600&q=80', // Kitchen
    'https://images.unsplash.com/photo-1571175443880-49e1d58b8770?auto=format&fit=crop&w=600&q=80', // TV
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80', // Blender/Appliance
    'https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&w=600&q=80', // Washing machine
    'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80', // Fridge context
    'https://images.unsplash.com/photo-1570222094114-28a9d889523e?auto=format&fit=crop&w=600&q=80', // Toaster/Kitchen
    'https://images.unsplash.com/photo-1544237526-cae15a57ed3e?auto=format&fit=crop&w=600&q=80', // Fan/Industrial
    'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=600&q=80'  // Cleaning robot
  ],
  'Beauty & Toys': [
    'https://images.unsplash.com/photo-1596462502278-27bfdd403cc2?auto=format&fit=crop&w=600&q=80', // Makeup
    'https://images.unsplash.com/photo-1515488554300-bf36060f5f81?auto=format&fit=crop&w=600&q=80', // Brushes
    'https://images.unsplash.com/photo-1559656914-a30970c631c9?auto=format&fit=crop&w=600&q=80', // Toy Car
    'https://images.unsplash.com/photo-1587855049254-351f40ed819e?auto=format&fit=crop&w=600&q=80', // Lego
    'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80', // Cosmetics
    'https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=600&q=80', // Rubber duck/Toy
    'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&w=600&q=80', // Plushie
    'https://images.unsplash.com/photo-1522335207-5186ee5a1c91?auto=format&fit=crop&w=600&q=80'  // Perfume
  ]
};

const generateProducts = (): Product[] => {
  const categories = [
    { name: 'Mobiles', brands: ['Apple', 'Samsung', 'Google', 'OnePlus', 'Xiaomi', 'Realme', 'Vivo', 'Oppo', 'Motorola'] },
    { name: 'Electronics', brands: ['Sony', 'Bose', 'JBL', 'Dell', 'HP', 'Logitech', 'Asus', 'Apple', 'Lenovo'] },
    { name: 'Fashion', brands: ['Nike', 'Adidas', 'Puma', 'Levi\'s', 'Zara', 'H&M', 'Gucci', 'Allen Solly', 'FabIndia'] },
    { name: 'Home', brands: ['IKEA', 'Herman Miller', 'Dyson', 'Philips', 'Sleepwell', 'Milton', 'Prestige', 'Bosch'] },
    { name: 'Appliances', brands: ['LG', 'Samsung', 'Whirlpool', 'Haier', 'Godrej', 'Voltas', 'Daikin', 'Panasonic'] },
    { name: 'Beauty & Toys', brands: ['Lego', 'Barbie', 'Nerf', 'Hot Wheels', 'Maybelline', 'Lakme', 'MAC', 'Nivea'] },
  ];

  const adjectives = ['Pro', 'Max', 'Ultra', 'Lite', 'Prime', 'Neo', 'Air', 'Plus', 'X', 'Elite', 'Gen 2'];
  const products: Product[] = [];

  let idCounter = 1;

  categories.forEach(cat => {
    for (let i = 0; i < 50; i++) {
      const brand = cat.brands[Math.floor(Math.random() * cat.brands.length)];
      const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
      const basePrice = Math.floor(Math.random() * 1000) + 20;
      const discountPercent = Math.floor(Math.random() * 40) + 5;
      const originalPrice = Math.floor(basePrice * (1 + discountPercent / 100));
      
      let productName = `${brand} ${cat.name}`;
      if (cat.name === 'Mobiles' || cat.name === 'Electronics') {
          productName = `${brand} ${adj} ${cat.name === 'Mobiles' ? 'Phone' : 'Device'}`;
      } else if (cat.name === 'Fashion') {
          productName = `${brand} ${adj} Wear`;
      } else if (cat.name === 'Beauty & Toys') {
          productName = `${brand} ${adj} Set`;
      } else {
          productName = `${brand} ${adj} ${cat.name.slice(0,-1)}`;
      }

      // Pick a random image from the category pool
      const imgPool = CATEGORY_IMAGES[cat.name] || CATEGORY_IMAGES['Electronics'];
      const baseImage = imgPool[Math.floor(Math.random() * imgPool.length)];
      
      const product: Product = {
        id: `p${idCounter++}`,
        title: `${productName} - ${Math.floor(Math.random() * 1000)}`,
        description: `Experience the best quality with ${productName}. Top rated in ${cat.name}. Features state-of-the-art technology and premium materials. Perfect for everyday use.`,
        price: basePrice,
        originalPrice: originalPrice,
        discount: `${discountPercent}% off`,
        category: cat.name, // Critical: Must match 'Mobiles' or 'Electronics' exactly
        image: baseImage,
        rating: Number((Math.random() * 2 + 3).toFixed(1)),
        reviews: Math.floor(Math.random() * 5000),
        tags: [cat.name.toLowerCase(), brand.toLowerCase(), adj.toLowerCase()],
        stock: Math.floor(Math.random() * 50) + 1
      };

      // Add Variants based on Category
      if (cat.name === 'Fashion') {
        product.sizes = ['S', 'M', 'L', 'XL', 'XXL'];
        product.colors = ['Black', 'White', 'Navy Blue', 'Red', 'Grey'];
      } else if (cat.name === 'Mobiles') {
        product.colors = ['Phantom Black', 'Silver', 'Gold', 'Deep Purple'];
        product.storage = ['128GB', '256GB', '512GB'];
        product.ram = ['8GB', '12GB'];
      } else if (cat.name === 'Electronics') {
        product.colors = ['Black', 'Silver', 'White'];
        if (productName.includes('Laptop') || brand === 'Dell' || brand === 'HP') {
             product.storage = ['512GB SSD', '1TB SSD'];
             product.ram = ['16GB', '32GB'];
        }
      } else if (cat.name === 'Home') {
         product.colors = ['Beige', 'Dark Grey', 'Brown', 'Blue'];
      }

      products.push(product);
    }
  });

  return products;
};

export const MOCK_PRODUCTS: Product[] = generateProducts();