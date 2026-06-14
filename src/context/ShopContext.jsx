import React, { createContext, useState, useEffect } from 'react';

export const ShopContext = createContext();

const PRODUCTS_DATA = [
  {
    id: 'iphone-6s-plus',
    name: 'iPhone 6s Plus 16GB (Silver)',
    price: 649.00,
    originalPrice: 739.00,
    discount: '15% OFF',
    image: '/assets/img/product/product-iphone.png',
    category: 'Mobile Phone',
    brand: 'Apple',
    description: '3D Touch. 12MP photos. 4K video. One integration of hardware and software.',
    features: ['3D Touch support', '12MP camera with OIS', '4K video recording', 'A9 chip with embedded M9 motion coprocessor']
  },
  {
    id: 'ipad-pro-97',
    name: '9.7-inch iPad Pro 32GB',
    price: 599.00,
    originalPrice: 799.00,
    discount: '32% OFF',
    image: '/assets/img/product/product-ipad-pro.png',
    category: 'Tablet',
    brand: 'Apple',
    description: 'Super. Computer. Now in two sizes. The 9.7-inch iPad Pro is an incredible combination of portability and performance.',
    features: ['9.7-inch Retina display with True Tone', 'A9X chip with 64-bit architecture', 'Four speaker audio', '12MP iSight camera']
  },
  {
    id: 'imac-21-retina',
    name: '21.5-inch iMac with Retina Display',
    price: 1099.00,
    originalPrice: 1299.00,
    discount: '20% OFF',
    image: '/assets/img/product/product-imac.png',
    category: 'Desktop',
    brand: 'Apple',
    description: 'Retina. Now in colossal and ginormous. Beautiful widescreen desktop computer with stunning visual performance.',
    features: ['21.5-inch Retina 4K display', 'Intel Core i5 processor', 'Intel Iris Pro Graphics 6200', 'Two Thunderbolt 2 ports']
  },
  {
    id: 'apple-watch-steel',
    name: 'Apple Watch Stainless steel cases',
    price: 599.00,
    originalPrice: 799.00,
    discount: '13% OFF',
    image: '/assets/img/product/product-apple-watch.png',
    category: 'Gadget',
    brand: 'Apple',
    description: 'You. At a glance. Stay active, healthy, and connected in premium style with a polished stainless steel case.',
    features: ['Stainless steel case', 'Sapphire crystal Retina display', 'Ceramic back', 'Heart rate sensor']
  },
  {
    id: 'macbook-pro-retina',
    name: 'MacBook Pro with Retina Display',
    price: 1299.00,
    originalPrice: 1499.00,
    discount: '30% OFF',
    image: '/assets/img/product/product-macbook-pro.png',
    category: 'Laptop',
    brand: 'Apple',
    description: 'Stunning Retina Display. Thin and light design. Superfast all-flash storage.',
    features: ['Stunning Retina display', 'Dual-core Intel Core i5 or i7', 'Intel Iris Graphics 6100', 'Up to 10 hours battery life']
  },
  {
    id: 'apple-tv-32',
    name: 'Apple TV 32GB',
    price: 149.00,
    originalPrice: 249.00,
    discount: '40% OFF',
    image: '/assets/img/product/product-apple-tv.png',
    category: 'TV',
    brand: 'Apple',
    description: 'The future of television is here. Access all your favorite channels, movies, and apps in one place.',
    features: ['Siri Remote with Touch surface', '1080p Full HD resolution', 'A8 chip with 64-bit architecture', 'App Store for Apple TV']
  },
  {
    id: 'samsung-s7-edge',
    name: 'Samsung Galaxy S7 Edge + Gear 360 + Gear VR',
    price: 799.00,
    originalPrice: 899.00,
    discount: '11% OFF',
    image: '/assets/img/product/product-samsung-s7-edge.jpg',
    category: 'Mobile Phone',
    brand: 'Samsung',
    description: 'Redefine what a phone can do. Curved screen design with premium camera and accessories bundle.',
    features: ['Dual-pixel 12MP camera', 'Water and dust resistant (IP68)', '5.5" Quad HD Super AMOLED screen', 'Includes Gear 360 and Gear VR']
  },
  {
    id: 'samsung-note5-black',
    name: 'Samsung Galaxy Note 5 Black',
    price: 599.00,
    originalPrice: 799.00,
    discount: '32% OFF',
    image: '/assets/img/product/product-samsung-note5.png',
    category: 'Mobile Phone',
    brand: 'Samsung',
    description: 'It is still the screen you love, the pen you use, and the device you need to get things done.',
    features: ['5.7-inch Quad HD Super AMOLED display', 'Enhanced S Pen capability', '4GB RAM for powerful multitasking', 'Fast charging support']
  },
  {
    id: 'iphone-se-32',
    name: 'iPhone SE 32GB/64GB',
    price: 499.00,
    originalPrice: 599.00,
    discount: '20% OFF',
    image: '/assets/img/product/product-iphone-se.png',
    category: 'Mobile Phone',
    brand: 'Apple',
    description: 'A big step for small. The most powerful 4-inch phone ever created, in a beloved compact design.',
    features: ['4-inch Retina display', 'A9 chip (same as iPhone 6s)', '12MP camera with Live Photos', 'Touch ID security']
  },
  {
    id: 'asus-zenfone2',
    name: 'Asus ZenFone 2 (ZE550ML)',
    price: 399.00,
    originalPrice: 453.00,
    discount: '15% OFF',
    image: '/assets/img/product/product-zenfone2.png',
    category: 'Mobile Phone',
    brand: 'Asus',
    description: 'See What Others Can’t See. Superb performance meets sharp design and rich user features.',
    features: ['5.5-inch IPS display', 'Intel Atom Quad-Core processor', '2GB/4GB RAM options', '13MP PixelMaster camera']
  },
  {
    id: 'sony-xperia-z',
    name: 'Sony Xperia Z Black Color',
    price: 599.00,
    originalPrice: 799.00,
    discount: '32% OFF',
    image: '/assets/img/product/product-xperia-z.png',
    category: 'Mobile Phone',
    brand: 'Sony',
    description: 'For unexpectedly beautiful moments. Premium waterproof design with a stunning Full HD screen.',
    features: ['5.0-inch 1080p display', 'Waterproof and dust resistant', '13MP camera with Exmor RS sensor', 'Snapdragon S4 Pro processor']
  },
  {
    id: 'lumia-532-orange',
    name: 'Microsoft Lumia 531 Smartphone Orange',
    price: 99.00,
    originalPrice: 199.00,
    discount: '20% OFF',
    image: '/assets/img/product/product-lumia-532.png',
    category: 'Mobile Phone',
    brand: 'Microsoft',
    description: '1 Year Local Manufacturer Warranty. Reliable and colorful smartphone loaded with popular Microsoft services.',
    features: ['4.0-inch display', 'Windows Phone operating system', 'Quad-core processor', 'Built-in Skype and Office']
  },
  {
    id: 'huawei-mediapad-t1',
    name: 'Huawei MediaPad T1 7.0',
    price: 299.00,
    originalPrice: 349.00,
    discount: '14% OFF',
    image: '/assets/img/product/product-huawei-mediapad.jpg',
    category: 'Tablet',
    brand: 'Huawei',
    description: 'Vibrant colors. Beautifully displayed. Compact 7-inch tablet that easily fits in your pocket.',
    features: ['7.0-inch IPS display', '4100 mAh long-lasting battery', 'Slim and light metal unibody', '3G voice calls support']
  },
  {
    id: 'galaxy-tab-s2',
    name: 'Samsung Galaxy Tab S2 Black',
    price: 399.99,
    originalPrice: 499.00,
    discount: '32% OFF',
    image: '/assets/img/product/product-galaxy-tab2.png',
    category: 'Tablet',
    brand: 'Samsung',
    description: 'A Brilliant Screen That Adjusts to You. Slim and lightweight tablet built for productivity and entertainment.',
    features: ['9.7-inch Super AMOLED display', 'Octa-core processor', '3GB RAM', '8MP rear-facing camera']
  },
  {
    id: 'galaxy-tab-a',
    name: 'Samsung Galaxy Tab A 9.7" 16GB (Wi-Fi)',
    price: 349.99,
    originalPrice: 399.99,
    discount: '20% OFF',
    image: '/assets/img/product/product-galaxy-taba.png',
    category: 'Tablet',
    brand: 'Samsung',
    description: 'Keep All Your Samsung Devices In Sync. Lightweight design, easy-to-use interface, and expandable storage.',
    features: ['9.7-inch screen size', 'Multi-window capability', 'Kids Mode feature', '1.2 GHz Quad-Core processor']
  },
  {
    id: 'hp-spectre-x2',
    name: 'HP Spectre x2 12-a011nr',
    price: 799.99,
    originalPrice: 850.00,
    discount: '15% OFF',
    image: '/assets/img/product/product-hp-spectrex2.png',
    category: 'Tablet',
    brand: 'HP',
    description: 'Our thinnest detachable separates from all others. Work as a laptop, play as a tablet.',
    features: ['12-inch Full HD display', 'Intel Core m3 processor', 'Includes detachable keyboard', 'Audio by Bang & Olufsen']
  },
  {
    id: 'sony-xperia-z2-tab',
    name: 'Sony Xperia Z2 Tablet Black Color',
    price: 199.00,
    originalPrice: 259.00,
    discount: '32% OFF',
    image: '/assets/img/product/product-xperia-z2.png',
    category: 'Tablet',
    brand: 'Sony',
    description: 'Extremely thin, lightweight and waterproof. The world\'s most portable entertainment hub.',
    features: ['10.1-inch Triluminos display', 'Waterproof and dust tight', 'Snapdragon 801 processor', 'Digital Noise Cancelling technology']
  },
  {
    id: 'ipad-air-2',
    name: 'iPad Air 2 32GB/64GB',
    price: 399.00,
    originalPrice: 459.00,
    discount: '20% OFF',
    image: '/assets/img/product/product-ipad-air.png',
    category: 'Tablet',
    brand: 'Apple',
    description: 'Light. Heavyweight. Incredible power in a profile that is just 6.1 millimeters thin.',
    features: ['9.7-inch Retina display', 'Touch ID fingerprint sensor', 'A8X chip with M8 coprocessor', '8MP iSight camera']
  },
  {
    id: 'ipad-pro-128',
    name: 'iPad Pro Wi-Fi 128GB - Silver',
    price: 699.00,
    originalPrice: 799.00,
    discount: '12% OFF',
    image: '/assets/img/product/product-ipad.jpg',
    category: 'Tablet',
    brand: 'Apple',
    description: 'Thin, light, and massive. Designed to handle tasks normally reserved for workstations.',
    features: ['12.9-inch Retina display', 'A9X chip', 'Four speaker audio', '128GB storage']
  },
  {
    id: 'imac-21-standard',
    name: '21.5-inch iMac Standard',
    price: 1299.00,
    originalPrice: 1399.00,
    discount: '7% OFF',
    image: '/assets/img/product/product-imac.jpg',
    category: 'Desktop',
    brand: 'Apple',
    description: 'The widescreen desktop that delivers spectacular performance in an impossibly thin frame.',
    features: ['21.5-inch display', 'Intel Core i5 processor', '8GB memory', '1TB hard drive']
  },
  {
    id: 'iphone-6s-16',
    name: 'iPhone 6s 16GB - Silver',
    price: 649.00,
    originalPrice: 699.00,
    discount: '7% OFF',
    image: '/assets/img/product/product-iphone.png',
    category: 'Mobile Phone',
    brand: 'Apple',
    description: 'The standard iPhone 6s experience in classic silver finish.',
    features: ['4.7-inch Retina display', '3D Touch', '12MP camera', 'A9 chip']
  }
];

export const ShopProvider = ({ children }) => {
  const [products, setProducts] = useState(PRODUCTS_DATA);
  const [cart, setCart] = useState([
    { product: PRODUCTS_DATA.find(p => p.id === 'ipad-pro-128'), quantity: 1 },
    { product: PRODUCTS_DATA.find(p => p.id === 'imac-21-retina'), quantity: 1 }
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTheme, setActiveTheme] = useState('default');
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zip: '',
    country: 'United States'
  });

  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.product.id !== productId));
  };

  const updateCartQty = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartSubtotal = () => {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const getCartTotal = () => {
    const subtotal = getCartSubtotal();
    return subtotal > 100 ? subtotal : subtotal + 10.00; // Free delivery over $100, otherwise $10 shipping
  };

  const changeTheme = (themeName, themeCssUrl) => {
    setActiveTheme(themeName);
    const themeLink = document.getElementById('theme-css');
    if (themeLink) {
      if (themeName === 'default') {
        themeLink.setAttribute('href', '');
      } else {
        themeLink.setAttribute('href', themeCssUrl);
      }
    }
  };

  return (
    <ShopContext.Provider value={{
      products,
      cart,
      addToCart,
      removeFromCart,
      updateCartQty,
      clearCart,
      getCartSubtotal,
      getCartTotal,
      searchQuery,
      setSearchQuery,
      activeTheme,
      changeTheme,
      shippingInfo,
      setShippingInfo
    }}>
      {children}
    </ShopContext.Provider>
  );
};
