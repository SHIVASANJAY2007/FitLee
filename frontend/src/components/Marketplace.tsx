import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Star, Gem, Crown, Zap, Target, Award, Flame, ArrowLeft, Trash2, Plus, Minus, Clock, CheckCircle, TrendingUp, History, Dumbbell, Salad, BarChart3, Users, Moon, Pill, Glasses, AlertTriangle } from 'lucide-react';
import { NumberTicker } from './ui/NumberTicker';
import { Stagger, StaggerItem } from './ui/Stagger';
import { fireConfetti } from './ui/confetti';
import { TiltCard } from './ui/TiltCard';
import { ErrorShake } from './ui/ErrorShake';

// Shared enter transition for the three views (sub-300ms, ease-out)
const viewMotion = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.2, ease: [0.23, 1, 0.32, 1] as const },
};

interface MarketplaceProps {
  totalNFTRewards: number;
  onPurchase: (items: any[], totalCost: number) => void;
}

const Marketplace = ({ totalNFTRewards, onPurchase }: MarketplaceProps) => {
  const [cart, setCart] = useState<any[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showTransactions, setShowTransactions] = useState(false);

  // Insufficient-funds feedback: which card is shaking + a short toast
  const [shakeId, setShakeId] = useState<number | null>(null);
  const [shakeTrigger, setShakeTrigger] = useState(0);
  const [insufficientMsg, setInsufficientMsg] = useState<string | null>(null);
  const toastTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  // Mock transaction history
  const transactionHistory = [
    {
      id: 1,
      type: 'purchase',
      item: 'Elite Training Pack',
      amount: -50,
      date: '2024-01-15',
      status: 'completed'
    },
    {
      id: 2,
      type: 'reward',
      item: 'Workout Completion',
      amount: +25,
      date: '2024-01-14',
      status: 'completed'
    },
    {
      id: 3,
      type: 'reward',
      item: 'Perfect Form Bonus',
      amount: +15,
      date: '2024-01-13',
      status: 'completed'
    },
    {
      id: 4,
      type: 'purchase',
      item: 'Nutrition Optimization Pro',
      amount: -75,
      date: '2024-01-12',
      status: 'completed'
    },
    {
      id: 5,
      type: 'reward',
      item: 'Streak Milestone',
      amount: +40,
      date: '2024-01-10',
      status: 'completed'
    }
  ];
  const marketplaceItems = [
    {
      id: 1,
      name: 'Elite Training Pack',
      description: 'Unlock 5 premium AI-powered workout plans with advanced analytics',
      price: 50,
      image: 'dumbbell',
      category: 'Training',
      rarity: 'Epic',
      benefits: ['5 Premium Workouts', 'AI Analytics', 'Form Optimization'],
      discount: null,
      purchases: 1250,
      isPopular: true
    },
    {
      id: 2,
      name: 'Legendary Equipment Set',
      description: 'Professional-grade equipment recommendations based on your performance',
      price: 100,
      image: 'zap',
      category: 'Equipment',
      rarity: 'Legendary',
      benefits: ['Custom Equipment Plan', 'Expert Recommendations', 'Lifetime Support'],
      discount: 20,
      purchases: 890,
      isPopular: true
    },
    {
      id: 3,
      name: 'Nutrition Optimization Pro',
      description: 'AI-powered meal planning and macro tracking for peak performance',
      price: 75,
      image: 'salad',
      category: 'Nutrition',
      rarity: 'Epic',
      benefits: ['Custom Meal Plans', 'Macro Tracking', 'Progress Analytics'],
      discount: null,
      purchases: 650
    },
    {
      id: 4,
      name: 'Performance Monitoring Suite',
      description: 'Advanced biometric tracking and real-time performance insights',
      price: 150,
      image: 'chart',
      category: 'Analytics',
      rarity: 'Mythical',
      benefits: ['Real-time Monitoring', 'Advanced Analytics', 'Health Integration'],
      discount: 15,
      purchases: 420
    },
    {
      id: 5,
      name: 'Elite Coach Access',
      description: '1-on-1 sessions with certified elite fitness coaches',
      price: 200,
      image: 'users',
      category: 'Coaching',
      rarity: 'Mythical',
      benefits: ['Personal Coaching', 'Custom Programs', 'Weekly Check-ins'],
      discount: null,
      purchases: 380
    },
    {
      id: 6,
      name: 'Recovery Optimization Kit',
      description: 'Advanced recovery protocols and sleep optimization techniques',
      price: 60,
      image: 'moon',
      category: 'Recovery',
      rarity: 'Rare',
      benefits: ['Sleep Tracking', 'Recovery Plans', 'Stress Management'],
      discount: 25,
      purchases: 720
    },
    {
      id: 7,
      name: 'Supplement Stack Pro',
      description: 'Personalized supplement recommendations based on your goals',
      price: 80,
      image: 'pill',
      category: 'Supplements',
      rarity: 'Epic',
      benefits: ['Custom Stack', 'Quality Sourcing', 'Progress Tracking'],
      discount: null,
      purchases: 590
    },
    {
      id: 8,
      name: 'Virtual Reality Training',
      description: 'Immersive VR workout experiences with gamified challenges',
      price: 300,
      image: 'glasses',
      category: 'Technology',
      rarity: 'Mythical',
      benefits: ['VR Workouts', 'Gamification', 'Social Features'],
      discount: 30,
      purchases: 210
    }
  ];

  const popularItems = marketplaceItems.filter(item => item.isPopular);

  const getRarityIcon = (image: string) => {
    switch (image) {
      case 'dumbbell': return <Dumbbell className="w-8 h-8" />;
      case 'zap': return <Zap className="w-8 h-8" />;
      case 'salad': return <Salad className="w-8 h-8" />;
      case 'chart': return <BarChart3 className="w-8 h-8" />;
      case 'users': return <Users className="w-8 h-8" />;
      case 'moon': return <Moon className="w-8 h-8" />;
      case 'pill': return <Pill className="w-8 h-8" />;
      case 'glasses': return <Glasses className="w-8 h-8" />;
      default: return <Gem className="w-8 h-8" />;
    }
  };

  const getRarityStyle = (rarity: string) => {
    switch (rarity) {
      case 'Mythical': return 'bg-elite-gold text-primary-foreground';
      case 'Legendary': return 'bg-primary text-primary-foreground';
      case 'Epic': return 'bg-accent text-primary-foreground';
      case 'Rare': return 'bg-muted text-foreground';
      default: return 'bg-muted text-foreground';
    }
  };

  const getRarityBorder = (rarity: string) => {
    switch (rarity) {
      case 'Mythical': return 'border-elite-gold';
      case 'Legendary': return 'border-primary';
      case 'Epic': return 'border-accent';
      case 'Rare': return 'border-muted';
      default: return 'border-border';
    }
  };

  const getRarityText = (rarity: string) => {
    switch (rarity) {
      case 'Mythical': return 'text-elite-gold';
      case 'Legendary': return 'text-primary';
      case 'Epic': return 'text-accent';
      case 'Rare': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Training': return <Target className="w-4 h-4" />;
      case 'Equipment': return <Zap className="w-4 h-4" />;
      case 'Nutrition': return <Salad className="w-4 h-4" />;
      case 'Analytics': return <BarChart3 className="w-4 h-4" />;
      case 'Coaching': return <Crown className="w-4 h-4" />;
      case 'Recovery': return <Flame className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
  };

  const getDiscountedPrice = (price: number, discount: number | null) => {
    if (!discount) return price;
    return Math.floor(price * (1 - discount / 100));
  };

  const canAfford = (price: number, discount: number | null) => {
    const finalPrice = getDiscountedPrice(price, discount);
    return totalNFTRewards >= finalPrice;
  };

  const handleAddToCart = (item: any) => {
    const finalPrice = getDiscountedPrice(item.price, item.discount);
    if (canAfford(item.price, item.discount)) {
      const existingItem = cart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        setCart(cart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        ));
      } else {
        setCart([...cart, { ...item, finalPrice, quantity: 1 }]);
      }
      setShowCart(true);
    } else {
      // Can't afford: shake the card and surface a motivating toast
      setShakeId(item.id);
      setShakeTrigger((t) => t + 1);
      setInsufficientMsg(
        `You need ${finalPrice} rewards for ${item.name} — train hard to earn more!`
      );
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setInsufficientMsg(null), 3200);
    }
  };

  const handleUpdateQuantity = (id: number, change: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + change);
        return newQuantity === 0 ? null : { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean));
  };

  const handleRemoveFromCart = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const getTotalCartValue = () => {
    return cart.reduce((total, item) => total + (item.finalPrice * item.quantity), 0);
  };

  const handleCheckout = () => {
    const totalCost = getTotalCartValue();
    if (totalCost <= totalNFTRewards && totalCost > 0) {
      // Expand quantities into individual purchase records so the parent
      // gets one entry per unit, plus the total cost to deduct from the balance.
      const items = cart.flatMap(item =>
        Array.from({ length: item.quantity }, () => ({ ...item }))
      );
      onPurchase(items, totalCost);
      setCart([]);
      setShowCart(false);
      // Celebrate the purchase (canvas-confetti, brand colors)
      fireConfetti({
        particleCount: 110,
        spread: 85,
        origin: { x: 0.5, y: 0.7 },
      });
    }
  };

  if (showCart) {
    return (
      <motion.div {...viewMotion} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <button
            onClick={() => setShowCart(false)}
            className="flex items-center space-x-2 text-primary hover:text-primary-glow transition-colors font-medium uppercase tracking-wide"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Marketplace</span>
          </button>
        </div>

        <div className="bg-card border border-border p-8">
          <h2 className="display-lg text-4xl text-foreground mb-6">
            Shopping Cart
          </h2>

          {cart.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-xl text-muted-foreground">Your cart is empty</p>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-8">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-background border border-border">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 ${getRarityStyle(item.rarity)} flex items-center justify-center`}>
                        {getRarityIcon(item.image)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.finalPrice} Rewards each</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleUpdateQuantity(item.id, -1)}
                          className="w-8 h-8 bg-muted hover:bg-muted/80 flex items-center justify-center transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(item.id, 1)}
                          className="w-8 h-8 bg-primary hover:bg-primary-glow text-primary-foreground flex items-center justify-center transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-foreground">{item.finalPrice * item.quantity} Rewards</p>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="text-destructive hover:text-destructive/80"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-6">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl font-semibold text-foreground">Total:</span>
                  <span className="text-2xl font-bold text-accent">{getTotalCartValue()} Rewards</span>
                </div>
                <div className="flex space-x-4">
                  <button
                    onClick={() => setCart([])}
                    className="flex-1 py-3 border border-border hover:bg-muted transition-colors"
                  >
                    Clear Cart
                  </button>
                  <button
                    onClick={handleCheckout}
                    disabled={getTotalCartValue() > totalNFTRewards}
                    className={`flex-1 py-3 font-bold uppercase tracking-wide transition-colors duration-200 ${
                      getTotalCartValue() <= totalNFTRewards
                        ? 'bg-primary text-primary-foreground hover:bg-primary-glow shadow-primary'
                        : 'bg-muted text-muted-foreground cursor-not-allowed'
                    }`}
                  >
                    {getTotalCartValue() <= totalNFTRewards ? 'Complete Purchase' : 'Insufficient Rewards'}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </motion.div>
    );
  }

  if (showTransactions) {
    return (
      <motion.div {...viewMotion} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <button
            onClick={() => setShowTransactions(false)}
            className="flex items-center space-x-2 text-primary hover:text-primary-glow transition-colors font-medium uppercase tracking-wide"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Marketplace</span>
          </button>
        </div>

        <div className="bg-card border border-border p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="display-lg text-4xl text-foreground">
              NFT Transaction History
            </h2>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Current Balance</p>
              <p className="text-2xl font-bold text-secondary">{totalNFTRewards} Rewards</p>
            </div>
          </div>

          <div className="space-y-4">
            {transactionHistory.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 bg-background border border-border">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 flex items-center justify-center ${
                    transaction.type === 'reward' ? 'bg-accent text-primary-foreground' : 'bg-destructive text-destructive-foreground'
                  }`}>
                    {transaction.type === 'reward' ? <Award className="w-5 h-5" /> : <ShoppingBag className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{transaction.item}</h3>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {transaction.date}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${
                    transaction.amount > 0 ? 'text-accent' : 'text-destructive'
                  }`}>
                    {transaction.amount > 0 ? '+' : ''}{transaction.amount} Rewards
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center justify-end">
                    <CheckCircle className="w-4 h-4 mr-1 text-accent" />
                    {transaction.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div {...viewMotion} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="display-lg text-6xl md:text-7xl text-foreground mb-4">
          Elite Marketplace
        </h1>
        <p className="text-xl text-muted-foreground mb-6">
          Enhance your fitness journey with premium rewards
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 mb-6">
          <div className="inline-flex items-center space-x-3 bg-card border-2 border-border px-6 py-3">
            <Gem className="w-6 h-6 text-secondary" />
            <span className="text-lg font-semibold text-secondary">
              <NumberTicker value={totalNFTRewards} /> NFT Rewards Available
            </span>
          </div>
          {cart.length > 0 && (
            <button
              onClick={() => setShowCart(true)}
              className="relative inline-flex items-center space-x-2 bg-primary/10 border-2 border-primary px-6 py-3 hover:bg-primary/20 transition-colors"
            >
              <ShoppingBag className="w-5 h-5 text-primary" />
              <span className="text-primary font-semibold">Cart ({cart.length})</span>
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-accent flex items-center justify-center text-xs font-bold text-primary-foreground">
                {cart.reduce((total, item) => total + item.quantity, 0)}
              </span>
            </button>
          )}
          <button
            onClick={() => setShowTransactions(true)}
            className="inline-flex items-center space-x-2 bg-elite-gold/10 border-2 border-elite-gold px-6 py-3 hover:bg-elite-gold/20 transition-colors"
          >
            <History className="w-5 h-5 text-elite-gold" />
            <span className="text-elite-gold font-semibold">Transactions</span>
          </button>
        </div>
      </div>

      {/* Popular Products Section */}
      <div className="mb-12">
        <h2 className="text-3xl mb-6 text-foreground flex items-center">
          <TrendingUp className="w-6 h-6 mr-2 text-accent" />
          Most Popular
        </h2>
        <Stagger className="grid md:grid-cols-2 gap-6" stagger={0.08}>
          {popularItems.map((item) => {
            const affordable = canAfford(item.price, item.discount);
            const finalPrice = getDiscountedPrice(item.price, item.discount);

            return (
              <StaggerItem key={item.id} className="h-full">
                <TiltCard className="h-full" maxTilt={4}>
                  <ErrorShake
                    trigger={shakeId === item.id ? shakeTrigger : 0}
                    distance={5}
                    className="h-full"
                  >
                <div
                  className={`relative h-full bg-card border-2 p-6 transition-colors duration-200 ${getRarityBorder(item.rarity)} ${
                  affordable ? 'hover:border-primary' : 'opacity-70'
                }`}
                >
                <div className="absolute top-4 right-4 bg-accent text-primary-foreground px-2 py-1 text-xs font-bold">
                  {item.purchases}+ sold
                </div>
                <div className="text-center mb-4">
                  <div className={`w-16 h-16 ${getRarityStyle(item.rarity)} flex items-center justify-center mx-auto mb-3`}>
                    {getRarityIcon(item.image)}
                  </div>
                  <h3 className="text-2xl text-foreground mb-2">{item.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-4 text-center">{item.description}</p>
                <div className="text-center mb-4">
                  {item.discount ? (
                    <div className="space-y-1">
                      <div className="flex items-center justify-center space-x-2">
                        <span className="text-lg line-through text-muted-foreground">{item.price}</span>
                        <span className="text-sm bg-destructive text-destructive-foreground px-2 py-1">
                          -{item.discount}%
                        </span>
                      </div>
                      <div className="text-2xl font-bold text-accent">{finalPrice} Rewards</div>
                    </div>
                  ) : (
                    <div className="text-2xl font-bold text-accent">{item.price} Rewards</div>
                  )}
                </div>
                <button
                  onClick={() => handleAddToCart(item)}
                  className={`w-full py-3 font-bold uppercase tracking-wide transition-colors duration-200 flex items-center justify-center space-x-2 ${
                    affordable
                      ? 'bg-primary text-primary-foreground hover:bg-primary-glow shadow-primary'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{affordable ? 'Add to Cart' : 'Insufficient Rewards'}</span>
                </button>
                </div>
                  </ErrorShake>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>

      {/* All Products Section */}
      <div className="mb-12">
        <h2 className="text-3xl mb-6 text-foreground">All Products</h2>
        <Stagger className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" stagger={0.05}>
          {marketplaceItems.map((item) => {
            const affordable = canAfford(item.price, item.discount);
            const finalPrice = getDiscountedPrice(item.price, item.discount);

            return (
              <StaggerItem key={item.id} className="h-full">
                <TiltCard className="h-full" maxTilt={4}>
                  <ErrorShake
                    trigger={shakeId === item.id ? shakeTrigger : 0}
                    distance={5}
                    className="h-full"
                  >
                <div
                  className={`relative h-full bg-card border-2 p-6 transition-colors duration-200 ${getRarityBorder(item.rarity)} ${
                  affordable ? 'hover:border-primary' : 'opacity-70'
                }`}
                >
                {/* Header */}
                <div className="text-center mb-4">
                  <div className={`w-16 h-16 ${getRarityStyle(item.rarity)} flex items-center justify-center mx-auto mb-3`}>
                    {getRarityIcon(item.image)}
                  </div>
                  <h3 className="text-2xl text-foreground mb-2">{item.name}</h3>
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <span className={`px-2 py-1 border-2 text-xs font-semibold uppercase tracking-wide ${getRarityBorder(item.rarity)} ${getRarityText(item.rarity)}`}>
                      {item.rarity}
                    </span>
                    <span className="flex items-center space-x-1 text-xs text-muted-foreground">
                      {getCategoryIcon(item.category)}
                      <span>{item.category}</span>
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 text-center">
                  {item.description}
                </p>

                {/* Benefits */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-foreground mb-2 uppercase tracking-wide">Includes:</h4>
                  <ul className="space-y-1">
                    {item.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Star className="w-3 h-3 text-accent" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price */}
                <div className="text-center mb-4">
                  {item.discount ? (
                    <div className="space-y-1">
                      <div className="flex items-center justify-center space-x-2">
                        <span className="text-lg line-through text-muted-foreground">{item.price}</span>
                        <span className="text-sm bg-destructive text-destructive-foreground px-2 py-1">
                          -{item.discount}%
                        </span>
                      </div>
                      <div className="text-2xl font-bold text-accent">{finalPrice} Rewards</div>
                    </div>
                  ) : (
                    <div className="text-2xl font-bold text-accent">{item.price} Rewards</div>
                  )}
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => handleAddToCart(item)}
                  className={`w-full py-3 font-bold uppercase tracking-wide transition-colors duration-200 flex items-center justify-center space-x-2 ${
                    affordable
                      ? 'bg-primary text-primary-foreground hover:bg-primary-glow shadow-primary'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{affordable ? 'Add to Cart' : 'Insufficient Rewards'}</span>
                </button>
                </div>
                  </ErrorShake>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>

      <div className="mt-12 text-center">
        <div className="bg-card border border-border p-8 max-w-md mx-auto">
          <h3 className="text-2xl text-foreground mb-4">How to Earn More Rewards</h3>
          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Target className="w-4 h-4 text-primary" />
              <span>Complete workouts with perfect form</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-secondary" />
              <span>Achieve new personal records</span>
            </div>
            <div className="flex items-center space-x-2">
              <Flame className="w-4 h-4 text-accent" />
              <span>Maintain workout streaks</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-elite-gold" />
              <span>Upload videos for AI analysis</span>
            </div>
          </div>
        </div>
      </div>

      {/* Insufficient-funds toast (feedback for the shake) */}
      <AnimatePresence>
        {insufficientMsg && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-destructive text-destructive-foreground px-5 py-3 shadow-elite max-w-md"
          >
            <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-semibold">{insufficientMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Marketplace;
