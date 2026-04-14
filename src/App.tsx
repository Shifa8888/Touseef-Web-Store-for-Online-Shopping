import { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Moon, Sun, Heart, Star, Search, Trash2, Plus, Minus, Home, Info, Mail } from 'lucide-react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  image: string;
  rating: number;
  reviews: number;
  badge?: string;
  featured: boolean;
}

interface CartItem extends Product {
  quantity: number;
}

const products: Product[] = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    category: "Electronics",
    price: 12999,
    originalPrice: 19999,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    rating: 4.8,
    reviews: 342,
    badge: "Hot Deal",
    featured: true
  },
  {
    id: 2,
    name: "Luxury Smartwatch Pro",
    category: "Electronics",
    price: 24999,
    originalPrice: 39999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    rating: 4.7,
    reviews: 128,
    badge: "Bestseller",
    featured: true
  },
  {
    id: 3,
    name: "4K Ultra HD Camera",
    category: "Photography",
    price: 45999,
    originalPrice: 69999,
    image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500&h=500&fit=crop",
    rating: 4.9,
    reviews: 256,
    badge: "Premium",
    featured: true
  },
  {
    id: 4,
    name: "Professional Laptop Stand",
    category: "Accessories",
    price: 3499,
    originalPrice: 5999,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop",
    rating: 4.6,
    reviews: 89,
    featured: false
  },
  {
    id: 5,
    name: "Premium Keyboard RGB",
    category: "Peripherals",
    price: 8999,
    originalPrice: 14999,
    image: "https://images.unsplash.com/photo-1587829191301-46f017f9db75?w=500&h=500&fit=crop",
    rating: 4.8,
    reviews: 412,
    badge: "Hot Deal",
    featured: true
  },
  {
    id: 6,
    name: "Ergonomic Mouse Wireless",
    category: "Peripherals",
    price: 2999,
    originalPrice: 4999,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop",
    rating: 4.5,
    reviews: 267,
    featured: false
  },
  {
    id: 7,
    name: "Premium Monitor 32-inch",
    category: "Electronics",
    price: 34999,
    originalPrice: 54999,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop",
    rating: 4.7,
    reviews: 178,
    badge: "Bestseller",
    featured: true
  },
  {
    id: 8,
    name: "USB-C Hub Pro",
    category: "Accessories",
    price: 4999,
    originalPrice: 7999,
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=500&h=500&fit=crop",
    rating: 4.6,
    reviews: 145,
    featured: false
  },
  {
    id: 9,
    name: "Premium Phone Case",
    category: "Phone Accessories",
    price: 1999,
    originalPrice: 3499,
    image: "https://images.unsplash.com/photo-1615551304214-7f9fc92f33f3?w=500&h=500&fit=crop",
    rating: 4.4,
    reviews: 534,
    featured: false
  },
  {
    id: 10,
    name: "Portable SSD 1TB",
    category: "Storage",
    price: 7999,
    originalPrice: 12999,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500&h=500&fit=crop",
    rating: 4.8,
    reviews: 389,
    badge: "Hot Deal",
    featured: true
  },
  {
    id: 11,
    name: "Wireless Charging Pad",
    category: "Accessories",
    price: 1499,
    originalPrice: 2999,
    image: "https://images.unsplash.com/photo-1591290621512-4a0fe3b91554?w=500&h=500&fit=crop",
    rating: 4.5,
    reviews: 223,
    featured: false
  },
  {
    id: 12,
    name: "Premium Screen Protector",
    category: "Phone Accessories",
    price: 999,
    originalPrice: 1999,
    image: "https://images.unsplash.com/photo-1595225476933-0efcc88a75fe?w=500&h=500&fit=crop",
    rating: 4.3,
    reviews: 456,
    featured: false
  }
];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved) setDarkMode(JSON.parse(saved));
    const savedCart = localStorage.getItem('cart');
    if (savedCart) setCart(JSON.parse(savedCart));
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', ...new Set(products.map(p => p.category))];
  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const discount = Math.round(((cartTotal ? 0 : 0) + cart.reduce((sum, item) => sum + ((item.originalPrice - item.price) * item.quantity), 0)) / 100) * 100;

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className={`min-h-screen ${darkMode ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'}`}>
        
        {/* Header */}
        <header className={`sticky top-0 z-50 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} border-b shadow-sm`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              
              {/* Logo */}
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
                <h1 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Touseef</h1>
              </div>

              {/* Search Bar - Desktop */}
              <div className="hidden md:flex flex-1 mx-8">
                <div className={`relative w-full ${darkMode ? 'bg-slate-800' : 'bg-slate-100'} rounded-lg`}>
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={`w-full pl-10 pr-4 py-2 rounded-lg border-0 outline-none ${darkMode ? 'bg-slate-800 text-white placeholder-slate-500' : 'bg-slate-100 text-slate-900 placeholder-slate-500'}`}
                  />
                </div>
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-4">
                {/* Dark Mode Toggle */}
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`p-2 rounded-lg transition-colors ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'}`}
                >
                  {darkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
                </button>

                {/* Cart Button */}
                <button
                  onClick={() => setShowCart(!showCart)}
                  className={`relative p-2 rounded-lg transition-colors ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'}`}
                >
                  <ShoppingCart className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </button>

                {/* Mobile Menu Toggle */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Search Bar - Mobile */}
            <div className="md:hidden pb-4">
              <div className={`relative ${darkMode ? 'bg-slate-800' : 'bg-slate-100'} rounded-lg`}>
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2 rounded-lg border-0 outline-none ${darkMode ? 'bg-slate-800 text-white placeholder-slate-500' : 'bg-slate-100 text-slate-900 placeholder-slate-500'}`}
                />
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className={`md:hidden ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'} border-t p-4 space-y-2`}>
              <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-2 ${currentPage === 'home' ? 'bg-blue-600 text-white' : darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-200'}`}>
                <Home className="w-5 h-5" /> Home
              </button>
              <button onClick={() => { setCurrentPage('about'); setMobileMenuOpen(false); }} className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-2 ${currentPage === 'about' ? 'bg-blue-600 text-white' : darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-200'}`}>
                <Info className="w-5 h-5" /> About
              </button>
              <button onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }} className={`w-full text-left px-4 py-2 rounded-lg flex items-center gap-2 ${currentPage === 'contact' ? 'bg-blue-600 text-white' : darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-200'}`}>
                <Mail className="w-5 h-5" /> Contact
              </button>
            </div>
          )}
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Home Page */}
          {currentPage === 'home' && (
            <>
              {/* Hero Section */}
              <div className={`mt-8 rounded-2xl overflow-hidden ${darkMode ? 'bg-gradient-to-r from-blue-900 to-purple-900' : 'bg-gradient-to-r from-blue-600 to-purple-600'} text-white p-8 md:p-16`}>
                <div className="max-w-2xl">
                  <h2 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Touseef Web Store</h2>
                  <p className="text-lg mb-6 opacity-90">Discover premium electronics and accessories at unbeatable prices. Shop with confidence and enjoy free shipping on orders over Rs. 5000.</p>
                  <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
                    Shop Now
                  </button>
                </div>
              </div>

              {/* Featured Products Section */}
              {products.filter(p => p.featured).length > 0 && (
                <div className="mt-12 mb-8">
                  <h3 className="text-3xl font-bold mb-6">Featured Products</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.filter(p => p.featured).map(product => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        darkMode={darkMode}
                        isFavorite={favorites.includes(product.id)}
                        onFavorite={() => toggleFavorite(product.id)}
                        onAddToCart={() => addToCart(product)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Category Filter */}
              <div className="my-12">
                <h3 className="text-3xl font-bold mb-6">All Products</h3>
                <div className={`flex gap-2 mb-6 overflow-x-auto pb-2 ${darkMode ? 'bg-slate-900' : 'bg-slate-50'} p-4 rounded-lg`}>
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-colors ${
                        selectedCategory === category
                          ? 'bg-blue-600 text-white'
                          : darkMode
                          ? 'bg-slate-800 hover:bg-slate-700'
                          : 'bg-white hover:bg-slate-100 border border-slate-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                {/* Products Grid */}
                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map(product => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        darkMode={darkMode}
                        isFavorite={favorites.includes(product.id)}
                        onFavorite={() => toggleFavorite(product.id)}
                        onAddToCart={() => addToCart(product)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className={`text-center py-12 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    <p className="text-lg">No products found matching your search.</p>
                  </div>
                )}
              </div>
            </>
          )}

          {/* About Page */}
          {currentPage === 'about' && (
            <div className="py-12">
              <h2 className="text-4xl font-bold mb-8">About Touseef Web Store</h2>
              <div className={`${darkMode ? 'bg-slate-800' : 'bg-slate-100'} p-8 rounded-lg space-y-6`}>
                <p className="text-lg leading-relaxed">
                  Welcome to Touseef Web Store - Pakistan's premier online destination for premium electronics and accessories. Founded with a mission to make quality tech products accessible to everyone, we pride ourselves on offering authentic products at competitive prices.
                </p>
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className={`${darkMode ? 'bg-slate-700' : 'bg-white'} p-6 rounded-lg`}>
                    <h3 className="text-xl font-bold mb-2">✓ Authentic Products</h3>
                    <p>All products are 100% genuine and come with manufacturer warranties.</p>
                  </div>
                  <div className={`${darkMode ? 'bg-slate-700' : 'bg-white'} p-6 rounded-lg`}>
                    <h3 className="text-xl font-bold mb-2">✓ Fast Delivery</h3>
                    <p>Free shipping on orders over Rs. 5000 with express delivery options.</p>
                  </div>
                  <div className={`${darkMode ? 'bg-slate-700' : 'bg-white'} p-6 rounded-lg`}>
                    <h3 className="text-xl font-bold mb-2">✓ 30-Day Returns</h3>
                    <p>Hassle-free returns and exchanges within 30 days of purchase.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Contact Page */}
          {currentPage === 'contact' && (
            <div className="py-12">
              <h2 className="text-4xl font-bold mb-8">Contact Us</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className={`${darkMode ? 'bg-slate-800' : 'bg-slate-100'} p-8 rounded-lg`}>
                  <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
                  <div className="space-y-4">
                    <p><strong>Email:</strong> support@touseef.pk</p>
                    <p><strong>Phone:</strong> +92 300 1234567</p>
                    <p><strong>Address:</strong> Karachi, Pakistan</p>
                    <p><strong>Hours:</strong> Monday - Friday, 9AM - 6PM</p>
                  </div>
                </div>
                <form className={`${darkMode ? 'bg-slate-800' : 'bg-slate-100'} p-8 rounded-lg space-y-4`}>
                  <input type="text" placeholder="Your Name" className={`w-full px-4 py-2 rounded-lg border-0 outline-none ${darkMode ? 'bg-slate-700 text-white' : 'bg-white'}`} />
                  <input type="email" placeholder="Your Email" className={`w-full px-4 py-2 rounded-lg border-0 outline-none ${darkMode ? 'bg-slate-700 text-white' : 'bg-white'}`} />
                  <textarea placeholder="Your Message" rows={4} className={`w-full px-4 py-2 rounded-lg border-0 outline-none ${darkMode ? 'bg-slate-700 text-white' : 'bg-white'}`} />
                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>

        {/* Cart Sidebar */}
        {showCart && (
          <div className="fixed inset-0 z-40 overflow-hidden">
            <div className="absolute inset-0 bg-black opacity-50" onClick={() => setShowCart(false)}></div>
            <div className={`absolute right-0 top-0 h-full w-full max-w-md ${darkMode ? 'bg-slate-900' : 'bg-white'} shadow-lg flex flex-col`}>
              
              {/* Cart Header */}
              <div className={`flex items-center justify-between p-6 border-b ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                <h2 className="text-2xl font-bold">Shopping Cart</h2>
                <button onClick={() => setShowCart(false)} className={`p-2 rounded-lg hover:${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <p className={`text-center py-12 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Your cart is empty</p>
                ) : (
                  <div className="space-y-4">
                    {cart.map(item => (
                      <div key={item.id} className={`flex gap-4 ${darkMode ? 'bg-slate-800' : 'bg-slate-100'} p-4 rounded-lg`}>
                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                        <div className="flex-1">
                          <p className="font-semibold text-sm">{item.name}</p>
                          <p className="text-sm text-blue-600">Rs. {item.price.toLocaleString()}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className={`p-1 rounded ${darkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-white hover:bg-slate-200'}`}>
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-6 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className={`p-1 rounded ${darkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-white hover:bg-slate-200'}`}>
                              <Plus className="w-4 h-4" />
                            </button>
                            <button onClick={() => removeFromCart(item.id)} className="ml-auto p-1 text-red-500 hover:bg-red-50 rounded">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Cart Footer */}
              {cart.length > 0 && (
                <div className={`border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'} p-6 space-y-4`}>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>Rs. {cartTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping:</span>
                      <span className={cartTotal >= 5000 ? 'text-green-600 font-semibold' : ''}>
                        {cartTotal >= 5000 ? 'Free' : 'Rs. 250'}
                      </span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-green-600 font-semibold">
                        <span>Savings:</span>
                        <span>Rs. {discount.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                  <div className={`flex justify-between text-lg font-bold py-2 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                    <span>Total:</span>
                    <span>Rs. {(cartTotal + (cartTotal >= 5000 ? 0 : 250)).toLocaleString()}</span>
                  </div>
                  <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className={`mt-16 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'} border-t`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h4 className="text-lg font-bold mb-4">About Us</h4>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  Touseef Web Store is your trusted online shopping destination for premium electronics and accessories.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-4">Quick Links</h4>
                <ul className={`text-sm space-y-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  <li><button onClick={() => setCurrentPage('home')} className="hover:text-blue-600 transition-colors">Home</button></li>
                  <li><button onClick={() => setCurrentPage('about')} className="hover:text-blue-600 transition-colors">About</button></li>
                  <li><button onClick={() => setCurrentPage('contact')} className="hover:text-blue-600 transition-colors">Contact</button></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-4">Customer Service</h4>
                <ul className={`text-sm space-y-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Shipping Info</a></li>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">Returns</a></li>
                  <li><a href="#" className="hover:text-blue-600 transition-colors">FAQ</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-bold mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a href="#" className={`p-2 rounded-lg ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-slate-100'} transition-colors`}>
                    <FaFacebook className="w-5 h-5" />
                  </a>
                  <a href="#" className={`p-2 rounded-lg ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-slate-100'} transition-colors`}>
                    <FaTwitter className="w-5 h-5" />
                  </a>
                  <a href="#" className={`p-2 rounded-lg ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-slate-100'} transition-colors`}>
                    <FaInstagram className="w-5 h-5" />
                  </a>
                  <a href="#" className={`p-2 rounded-lg ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-slate-100'} transition-colors`}>
                    <FaLinkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
            <div className={`border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'} pt-8 text-center ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              <p>&copy; 2024 Touseef Web Store. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
  darkMode: boolean;
  isFavorite: boolean;
  onFavorite: () => void;
  onAddToCart: () => void;
}

function ProductCard({ product, darkMode, isFavorite, onFavorite, onAddToCart }: ProductCardProps) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className={`rounded-lg overflow-hidden ${darkMode ? 'bg-slate-800 hover:bg-slate-750' : 'bg-white hover:bg-slate-50'} shadow-md hover:shadow-xl transition-all duration-300`}>
      {/* Image Container */}
      <div className="relative overflow-hidden bg-slate-200 h-48">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
        
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
            {product.badge}
          </div>
        )}

        {/* Discount Badge */}
        <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold">
          -{discount}%
        </div>

        {/* Favorite Button */}
        <button
          onClick={onFavorite}
          className={`absolute bottom-3 right-3 p-2 rounded-full transition-all ${
            isFavorite
              ? 'bg-red-500 text-white'
              : `${darkMode ? 'bg-slate-700' : 'bg-white'} text-slate-600 hover:bg-red-500 hover:text-white`
          }`}
        >
          <Heart className="w-5 h-5" fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-3">
        <p className={`text-xs font-semibold text-blue-600 ${darkMode ? '' : ''}`}>{product.category}</p>
        <h3 className="font-semibold text-sm line-clamp-2">{product.name}</h3>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}`}
              />
            ))}
          </div>
          <span className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-blue-600">Rs. {product.price.toLocaleString()}</span>
          <span className={`text-sm line-through ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Rs. {product.originalPrice.toLocaleString()}</span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={onAddToCart}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}