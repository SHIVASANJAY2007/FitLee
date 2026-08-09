import React, { useState, useEffect } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { Home, MessageCircle, FileText, Target, User, LogIn, Settings, BarChart3, ShoppingBag } from 'lucide-react';
import { ScrollProgress } from './components/ui/ScrollProgress';
import HomePage from './components/HomePage';
import ChatGym from './components/ChatGym';
import ManualPlan from './components/ManualPlan';
import Ignition from './components/Ignition';
import Dashboard from './components/Dashboard';
import Marketplace from './components/Marketplace';
import AuthModal from './components/AuthModal';
import ProfileModal from './components/ProfileModal';
import { API_BASE, authHeaders } from './api';

const SESSION_KEY = 'fitlee_session';

interface SessionUser {
  id?: string;
  name?: string;
  email?: string;
}

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const prefersReducedMotion = useReducedMotion();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Mock user data for profile - in real app, this would come from your backend
  const [userData, setUserData] = useState({
    id: '1',
    username: 'Fitness Warrior',
    email: 'user@example.com',
    phone: '+91 9876543210',
    location: 'Perundurai, Tamil Nadu, IN',
    joinDate: '2024-01-15',
    membershipType: 'Premium',
    workoutPreference: 'Strength Training',
    fitnessGoal: 'Muscle Gain',
    avatar: '',
    // Dashboard specific data
    level: 15,
    xp: 2450,
    xpToNext: 550,
    streak: 12,
    totalWorkouts: 89,
    powerLevel: 85,
    rank: 'Elite Warrior',
    globalRank: 1247,
    weeklyXP: 320,
    monthlyXP: 1200,
    perfectFormDays: 8,
    prCount: 23,
    totalNFTRewards: 150,
    nfts: [
      { id: '1', name: 'Perfect Form Master', rarity: 'Legendary', value: '2.5 ETH', image: '🏆', animated: true },
      { id: '2', name: 'Streak Champion', rarity: 'Epic', value: '1.2 ETH', image: '🔥', animated: false },
      { id: '3', name: 'Power Lifter', rarity: 'Rare', value: '0.8 ETH', image: '💪', animated: false }
    ],
    achievements: [
      { name: 'First Workout', unlocked: true, progress: 100, icon: '🎯' },
      { name: 'Week Streak', unlocked: true, progress: 100, icon: '📅' },
      { name: 'Perfect Form', unlocked: false, progress: 75, icon: '✨' },
      { name: 'Power Level 100', unlocked: false, progress: 85, icon: '⚡' }
    ]
  });

  // Live NFT balance — the single source of truth for the rewards economy.
  // Earned in Ignition, spent in Marketplace, reflected on the Dashboard.
  const [nftBalance, setNftBalance] = useState(userData.totalNFTRewards);

  // Restore a saved session on load, then re-validate the token with the backend.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved?.token && saved?.user) {
        setToken(saved.token);
        setUser(saved.user);
        setIsLoggedIn(true);
        if (typeof saved.nftBalance === 'number') {
          setNftBalance(saved.nftBalance);
          setUserData(prev => ({ ...prev, totalNFTRewards: saved.nftBalance }));
        }
      }
    } catch {
      localStorage.removeItem(SESSION_KEY);
    }
  }, []);

  // Re-validate the restored token against the backend (silent; clears on failure)
  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${API_BASE}/me`, { headers: authHeaders(token) });
        if (res.ok) {
          const data = await res.json();
          if (!cancelled && data?.user) {
            setUser(prev => ({ ...prev, ...data.user, name: data.user.name, email: data.user.email }));
            setUserData(prev => ({ ...prev, username: data.user.name, email: data.user.email, id: data.user.id ?? prev.id }));
          }
        } else {
          // Token expired or invalid
          if (!cancelled) {
            localStorage.removeItem(SESSION_KEY);
            setToken(null);
            setUser(null);
            setIsLoggedIn(false);
          }
        }
      } catch {
        // Network failure — keep the local session, it will revalidate next time
      }
    })();
    return () => { cancelled = true; };
  }, [token]);

  // Persist the session whenever it changes
  useEffect(() => {
    if (!token || !user) return;
    localStorage.setItem(SESSION_KEY, JSON.stringify({ token, user, nftBalance }));
  }, [token, user, nftBalance]);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'chat', label: 'Chat Gym', icon: MessageCircle },
    { id: 'plan', label: 'Manual Plan', icon: FileText },
    { id: 'ignition', label: 'Ignition', icon: Target },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
  ];

  const handleAuth = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const handleAuthSuccess = (authData: { token: string; user?: SessionUser }) => {
    const authUser = authData.user || {};
    const newUser = {
      id: authUser.id || authUser._id || '1',
      name: authUser.name || authUser.username || 'User',
      email: authUser.email || 'user@example.com'
    };

    setToken(authData.token);
    setUser(newUser);
    setIsLoggedIn(true);
    setShowAuthModal(false);

    // Update userData for profile with auth data
    setUserData(prev => ({
      ...prev,
      username: newUser.name,
      email: newUser.email,
      id: newUser.id
    }));
  };

  const handleLogout = () => {
    localStorage.removeItem(SESSION_KEY);
    setToken(null);
    setUser(null);
    setIsLoggedIn(false);
    setActiveSection('home');
  };

  const handleProfileSave = (updatedData: Parameters<typeof setUserData>[0]) => {
    setUserData(updatedData);
    // Here you would typically send the data to your backend
    console.log('Profile updated:', updatedData);
  };

  // NFT economy: earning rewards adds to the balance
  const handleNFTReward = (amount: number) => {
    if (amount <= 0) return;
    setNftBalance(prev => prev + amount);
    setUserData(prev => ({ ...prev, totalNFTRewards: prev.totalNFTRewards + amount }));
  };

  // NFT economy: purchases deduct from the balance (never below zero)
  const handlePurchase = (items: unknown[], totalCost: number) => {
    if (totalCost <= 0) return;
    setNftBalance(prev => Math.max(0, prev - totalCost));
    setUserData(prev => ({ ...prev, totalNFTRewards: Math.max(0, prev.totalNFTRewards - totalCost) }));
    console.log('Purchase:', items);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return <HomePage />;
      case 'chat':
        return <ChatGym />;
      case 'plan':
        return <ManualPlan isLoggedIn={isLoggedIn} />;
      case 'ignition':
        return <Ignition userData={userData} onNFTReward={handleNFTReward} />;
      case 'dashboard':
        return <Dashboard userData={userData} />;
      case 'marketplace':
        return <Marketplace totalNFTRewards={nftBalance} onPurchase={handlePurchase} />;
      default:
        return <HomePage />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-background text-foreground">
      {/* Reading progress bar (react-bits scroll-progress adaptation) */}
      <ScrollProgress />

      {/* Navigation */}
      <nav className="sticky top-0 left-0 right-0 z-50 bg-background border-b-2 border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <Target className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="display-lg text-2xl text-foreground tracking-wide">
                FIT-LEE
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`relative flex items-center space-x-2 px-3 py-2 font-medium uppercase tracking-wide transition-colors duration-200 ${
                      active ? 'text-primary' : 'text-gray-400 hover:text-primary'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="nav-underline-desktop"
                        className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-primary"
                        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* User Section */}
            <div className="flex items-center space-x-4">
              {isLoggedIn ? (
                <div className="flex items-center space-x-3">
                  {/* User Profile Button */}
                  <button
                    onClick={() => setShowProfileModal(true)}
                    className="flex items-center space-x-2 px-3 py-2 rounded bg-card border border-border hover:border-primary transition-colors duration-200 group"
                  >
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <div className="hidden sm:block text-left">
                      <div className="text-sm font-medium text-white">{user?.name || 'User'}</div>
                      <div className="text-xs text-gray-400">{userData.membershipType}</div>
                    </div>
                  </button>

                  {/* Settings Dropdown */}
                  <div className="relative group">
                    <button className="p-2 rounded-lg bg-gray-800/50 border border-gray-700/50 hover:border-gray-600/50 transition-colors">
                      <Settings className="w-4 h-4 text-gray-400" />
                    </button>

                    {/* Dropdown Menu */}
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="py-1">
                        <button
                          onClick={() => setShowProfileModal(true)}
                          className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-primary transition-colors flex items-center space-x-2"
                        >
                          <User className="w-4 h-4" />
                          <span>View Profile</span>
                        </button>
                        <hr className="border-gray-700 my-1" />
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-red-500/20 hover:text-red-400 transition-colors flex items-center space-x-2"
                        >
                          <LogIn className="w-4 h-4 rotate-180" />
                          <span>Logout</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => handleAuth('login')}
                    className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-primary transition-colors"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => handleAuth('signup')}
                    className="px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground rounded hover:bg-primary-glow transition-colors duration-200 shadow-primary"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-border bg-background">
          <div className="flex justify-around py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`relative flex flex-col items-center space-y-1 p-2 transition-colors duration-200 ${
                    active ? 'text-primary' : 'text-gray-400 hover:text-primary'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs">{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-underline-mobile"
                      className="absolute inset-x-1 -bottom-0 h-0.5 bg-primary"
                      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content — quick fade/rise on section switch (sub-300ms, ease-out).
          Enter-only animation: an exit pass on the old subtree can stall when
          below-fold whileInView children are still in their hidden state. */}
      <main>
        <motion.div
          key={activeSection}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
        >
          {renderContent()}
        </motion.div>
      </main>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
          onSwitchMode={(mode) => setAuthMode(mode)}
        />
      )}

      {/* Profile Modal */}
      {showProfileModal && isLoggedIn && (
        <ProfileModal
          isOpen={showProfileModal}
          onClose={() => setShowProfileModal(false)}
          userData={userData}
          onSave={handleProfileSave}
        />
      )}
    </div>
    </MotionConfig>
  );
}

export default App;
