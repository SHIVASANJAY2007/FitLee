import React, { useState } from 'react';
import { ShoppingCart, Zap, Coins, Star, Search, X, Plus, Minus, ShoppingBag } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  category: 'supplements' | 'equipment' | 'apparel' | 'accessories';
  rating: number;
  reviews: number;
  pricing: {
    money: number;
    nft: number;
  };
  inStock: boolean;
  featured: boolean;
}

interface CartItem extends Product {
  quantity: number;
}

interface MarketplacePageProps {
  isOpen: boolean;
  onClose: () => void;
  userBalance: {
    money: number;
    nft: number;
  };
  onPurchase: (items: CartItem[], paymentMethod: 'money' | 'nft' | 'mixed') => void;
  isLoggedIn: boolean;                 
  onRequestLogin?: () => void;         
}

const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Whey Protein',
    description: 'High-quality whey protein for muscle building and recovery',
    image: 'https://i.postimg.cc/NjmLdhdK/prd-3907885-Muscle-Blaze-Biozyme-Performance-Whey-3.webp',
    category: 'supplements',
    rating: 4.8,
    reviews: 234,
    pricing: { money: 49.99, nft: 15 },
    inStock: true,
    featured: true
  },
  {
    id: '2',
    name: 'Adjustable Dumbbells Set',
    description: 'Professional grade adjustable dumbbells for home workouts',
    image: 'https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'equipment',
    rating: 4.9,
    reviews: 156,
    pricing: { money: 299.99, nft: 85 },
    inStock: true,
    featured: true
  },
  {
    id: '3',
    name: 'FIT-LEE Performance Tank',
    description: 'Moisture-wicking tank top with FIT-LEE branding',
    image: 'https://images.pexels.com/photos/8436730/pexels-photo-8436730.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'apparel',
    rating: 4.6,
    reviews: 89,
    pricing: { money: 24.99, nft: 8 },
    inStock: true,
    featured: false
  },
  {
    id: '4',
    name: 'Pre-Workout Energy Boost',
    description: 'High-energy pre-workout supplement for intense training',
    image: 'https://images.pexels.com/photos/3735747/pexels-photo-3735747.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'supplements',
    rating: 4.7,
    reviews: 178,
    pricing: { money: 34.99, nft: 12 },
    inStock: true,
    featured: false
  },
  {
    id: '5',
    name: 'Resistance Bands Set',
    description: 'Complete set of resistance bands for strength training',
    image: 'https://i.postimg.cc/FHpXrDRP/pexels-mikhail-nilov-8121238.jpg',
    category: 'equipment',
    rating: 4.5,
    reviews: 92,
    pricing: { money: 19.99, nft: 6 },
    inStock: true,
    featured: false
  },
  {
    id: '6',
    name: 'Smart Water Bottle',
    description: 'Temperature-controlled smart water bottle with app connectivity',
    image: 'https://i.postimg.cc/C57sBBqV/619far-Ihpx-L.jpg',
    category: 'accessories',
    rating: 4.4,
    reviews: 67,
    pricing: { money: 79.99, nft: 22 },
    inStock: false,
    featured: false
  }
];

const MarketplacePage: React.FC<MarketplacePageProps> = ({
  isOpen,
  onClose,
  userBalance,
  onPurchase,
  isLoggedIn,
  onRequestLogin
}) => {
  const [products] = useState<Product[]>(sampleProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'money' | 'nft' | 'mixed'>('money');
  const [isClosing, setIsClosing] = useState(false);

  if (!isOpen && !isClosing) return null;

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300);
  };

  if (!isLoggedIn) {
    return (
      <div
        className={`fixed inset-0 z-50 bg-black/80 backdrop-blur-sm ${isClosing ? 'animate-fadeOut' : 'animate-fadeIn'}`}
        onClick={handleClose}
      >
        <div
          className={`h-full w-full max-w-3xl mx-auto flex items-center justify-center ${isClosing ? 'animate-slideOut' : 'animate-slideIn'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-full mx-4 text-center bg-gray-900/80 border border-cyan-500/20 rounded-2xl p-12">
            <ShoppingBag className="w-20 h-20 text-cyan-400 mx-auto mb-6 animate-bounce" />
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Access Marketplace
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Discover exclusive fitness NFTs, premium gear, and digital rewards. <br />
              Please log in to unlock the marketplace!
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={onRequestLogin ? onRequestLogin : handleClose}
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 transition-all duration-200"
              >
                Login Now
              </button>
              <button
                onClick={handleClose}
                className="px-6 py-3 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700 transition-all duration-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const getTotalPrice = () =>
    cart.reduce(
      (total, item) => ({
        money: total.money + item.pricing.money * item.quantity,
        nft: total.nft + item.pricing.nft * item.quantity
      }),
      { money: 0, nft: 0 }
    );

  const canAfford = () => {
    const total = getTotalPrice();
    if (paymentMethod === 'money') return userBalance.money >= total.money;
    if (paymentMethod === 'nft') return userBalance.nft >= total.nft;
    return userBalance.money >= total.money && userBalance.nft >= total.nft;
  };

  const handlePurchase = () => {
    if (canAfford() && cart.length > 0) {
      onPurchase(cart, paymentMethod);
      setCart([]);
      setShowCart(false);
    }
  };

  const categories = [
    { id: 'all', name: 'All Products', icon: '🏪' },
    { id: 'supplements', name: 'Supplements', icon: '💊' },
    { id: 'equipment', name: 'Equipment', icon: '🏋️' },
    { id: 'apparel', name: 'Apparel', icon: '👕' },
    { id: 'accessories', name: 'Accessories', icon: '⌚' }
  ];

  return (
    <div
      className={`fixed inset-0 z-50 bg-black/80 backdrop-blur-sm ${isClosing ? 'animate-fadeOut' : 'animate-fadeIn'}`}
      onClick={handleClose}
    >
      <div
        className={`h-full w-full max-w-7xl mx-auto bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 ${isClosing ? 'animate-slideOut' : 'animate-slideIn'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-gray-900/95 backdrop-blur-md border-b border-gray-700/50 p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
                FIT-LEE Marketplace
              </h1>
              <p className="text-gray-300">Premium gym products & supplements</p>
            </div>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-4 px-4 py-2 rounded-lg bg-gray-800/50 border border-gray-700/30">
                <div className="flex items-center space-x-2">
                  <Coins className="w-5 h-5 text-green-400" />
                  <span className="text-white font-medium">${userBalance.money.toFixed(2)}</span>
                </div>
                <div className="w-px h-6 bg-gray-600" />
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-cyan-400" />
                  <span className="text-white font-medium">{userBalance.nft} NFT</span>
                </div>
              </div>

              <button
                onClick={() => setShowCart(true)}
                className="relative p-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all duration-200"
              >
                <ShoppingCart className="w-6 h-6" />
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </button>

              <button
                onClick={handleClose}
                className="p-3 rounded-lg bg-gray-700 hover:bg-gray-600 text-gray-300 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-800/50 border border-gray-700/30 text-white placeholder-gray-400 focus:border-cyan-400 focus:ring-cyan-400/20"
              />
            </div>

            <div className="flex space-x-2 overflow-x-auto">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-3 rounded-lg whitespace-nowrap transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                      : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50'
                  }`}
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 overflow-y-auto h-[calc(100vh-200px)]">
          {selectedCategory === 'all' && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <Star className="w-6 h-6 text-yellow-400 mr-2" />
                Featured Products
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.filter(p => p.featured).map(product => (
                  <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="text-2xl font-bold text-white mb-4">
              {selectedCategory === 'all' ? 'All Products' : categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
              ))}
            </div>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-white mb-2">No products found</h3>
              <p className="text-gray-400">Try adjusting your search or filters</p>
            </div>
          )}
        </div>

        {showCart && (
          <CartModal
            cart={cart}
            onClose={() => setShowCart(false)}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
            paymentMethod={paymentMethod}
            onPaymentMethodChange={setPaymentMethod}
            userBalance={userBalance}
            onPurchase={handlePurchase}
            canAfford={canAfford()}
            total={getTotalPrice()}
          />
        )}
      </div>
    </div>
  );
};

const ProductCard: React.FC<{ product: Product; onAddToCart: (product: Product) => void }> = ({
  product,
  onAddToCart
}) => {
  return (
    <div className="group bg-gray-800/50 border border-gray-700/30 rounded-xl overflow-hidden hover:border-cyan-400/50 transition-all duration-300 hover:transform hover:scale-105">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-red-400 font-bold">Out of Stock</span>
          </div>
        )}
        {product.featured && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-2 py-1 rounded-full text-xs font-bold">
            Featured
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-400 text-sm mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-gray-400 text-sm ml-2">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Coins className="w-4 h-4 text-green-400" />
              <span className="text-white font-bold">${product.pricing.money}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-white font-bold">{product.pricing.nft} NFT</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => onAddToCart(product)}
          disabled={!product.inStock}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
            product.inStock
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white'
              : 'bg-gray-700 text-gray-400 cursor-not-allowed'
          }`}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

const CartModal: React.FC<{
  cart: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  paymentMethod: 'money' | 'nft' | 'mixed';
  onPaymentMethodChange: (method: 'money' | 'nft' | 'mixed') => void;
  userBalance: { money: number; nft: number };
  onPurchase: () => void;
  canAfford: boolean;
  total: { money: number; nft: number };
}> = ({
  cart,
  onClose,
  onUpdateQuantity,
  onRemove,
  paymentMethod,
  onPaymentMethodChange,
  userBalance,
  onPurchase,
  canAfford,
  total
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl border border-gray-700/50 w-full max-w-2xl max-h-[80vh] overflow-hidden">
        <div className="p-6 border-b border-gray-700/50">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Shopping Cart</h2>
            <button onClick={onClose} className="p-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-gray-300">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-96">
          {cart.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400">Your cart is empty</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-800/50 rounded-lg">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h3 className="text-white font-medium">{item.name}</h3>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-green-400">${item.pricing.money}</span>
                      <span className="text-cyan-400">{item.pricing.nft} NFT</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="p-1 rounded bg-gray-700 hover:bg-gray-600 text-white">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-white w-8 text-center">{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="p-1 rounded bg-gray-700 hover:bg-gray-600 text-white">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button onClick={() => onRemove(item.id)} className="p-2 rounded-lg bg-red-600 hover:bg-red-500 text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-gray-700/50">
            <div className="mb-4">
              <h3 className="text-white font-medium mb-2">Payment Method</h3>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => onPaymentMethodChange('money')}
                  className={`p-3 rounded-lg border transition-all ${
                    paymentMethod === 'money'
                      ? 'border-green-400 bg-green-400/10 text-green-400'
                      : 'border-gray-600 text-gray-400 hover:border-gray-500'
                  }`}
                >
                  <Coins className="w-5 h-5 mx-auto mb-1" />
                  <div className="text-xs">Money Only</div>
                </button>
                <button
                  onClick={() => onPaymentMethodChange('nft')}
                  className={`p-3 rounded-lg border transition-all ${
                    paymentMethod === 'nft'
                      ? 'border-cyan-400 bg-cyan-400/10 text-cyan-400'
                      : 'border-gray-600 text-gray-400 hover:border-gray-500'
                  }`}
                >
                  <Zap className="w-5 h-5 mx-auto mb-1" />
                  <div className="text-xs">NFT Only</div>
                </button>
                <button
                  onClick={() => onPaymentMethodChange('mixed')}
                  className={`p-3 rounded-lg border transition-all ${
                    paymentMethod === 'mixed'
                      ? 'border-purple-400 bg-purple-400/10 text-purple-400'
                      : 'border-gray-600 text-gray-400 hover:border-gray-500'
                  }`}
                >
                  <div className="flex justify-center space-x-1 mb-1">
                    <Coins className="w-4 h-4" />
                    <Zap className="w-4 h-4" />
                  </div>
                  <div className="text-xs">Mixed</div>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4 p-4 bg-gray-800/50 rounded-lg">
              <span className="text-white font-medium">Total:</span>
              <div className="text-right">
                {(paymentMethod === 'money' || paymentMethod === 'mixed') && (
                  <div className="text-green-400 font-bold">${total.money.toFixed(2)}</div>
                )}
                {(paymentMethod === 'nft' || paymentMethod === 'mixed') && (
                  <div className="text-cyan-400 font-bold">{total.nft} NFT</div>
                )}
              </div>
            </div>

            <button
              onClick={onPurchase}
              disabled={!canAfford}
              className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-200 ${
                canAfford
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white'
                  : 'bg-gray-700 text-gray-400 cursor-not-allowed'
              }`}
            >
              {canAfford ? 'Complete Purchase' : 'Insufficient Balance'}
            </button>

            {!canAfford && (
              <p className="text-red-400 text-sm mt-2 text-center">You don't have enough balance for this purchase</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketplacePage;
