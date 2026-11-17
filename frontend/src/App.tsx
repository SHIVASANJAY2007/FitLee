import React, { useState } from 'react';
import { Home, MessageCircle, FileText, Target, User, LogIn, Settings, ShoppingBag } from 'lucide-react';
import HomePage from './components/HomePage';
import ChatGym from './components/ChatGym';
import ManualPlan from './components/ManualPlan';
import Ignition from './components/Ignition';
import AuthModal from './components/AuthModal';
import ProfileModal from './components/ProfileModal';
import MarketplacePage from "./components/MarketplacePage";

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any>(null);

  // Mock user data
  const [userData, setUserData] = useState({
    id: '1',
    username: 'Fitness Warrior',
    email: 'user@example.com',
    phone: '+91 9876543210',
    location: 'Perundurai, Tamil Nadu, IN',
    joinDate: '2024-01-15',
    workoutPreference: 'Strength Training',
    fitnessGoal: 'Muscle Gain',
    avatar: ''
  });

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'chat', label: 'Chat Gym', icon: MessageCircle },
    { id: 'plan', label: 'Manual Plan', icon: FileText },
    { id: 'ignition', label: 'Ignition', icon: Target },
    { id: 'marketplace', label: 'MarketPlace', icon: ShoppingBag },
  ];

  const handleAuth = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const handleAuthSuccess = (authData: any) => {
    const newUser = {
      id: authData.id || '1',
      name: authData.name || authData.username || 'User',
      email: authData.email || 'user@example.com'
    };
    setUser(newUser);
    setIsLoggedIn(true);
    setShowAuthModal(false);

    setUserData(prev => ({
      ...prev,
      username: newUser.name,
      email: newUser.email,
      id: newUser.id
    }));
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setActiveSection('home');
  };

  const handleProfileSave = (updatedData: any) => {
    setUserData(updatedData);
    console.log('Profile updated:', updatedData);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return (
          <HomePage
            onStartJourney={() => {
              if (isLoggedIn) {
                setActiveSection('marketplace');
              } else {
                setAuthMode('login');
                setShowAuthModal(true);
              }
            }}
          />
        );
      case 'chat':
        return <ChatGym isLoggedIn={isLoggedIn} />;
      case 'plan':
        return <ManualPlan isLoggedIn={isLoggedIn} />;
      case 'ignition':
        return <Ignition isLoggedIn={isLoggedIn} user={user} />;
      case 'marketplace':
  return (
    <MarketplacePage
      isOpen={true}
      onClose={() => setActiveSection('home')}
      userBalance={{ money: 100, nft: 6 }}
      onPurchase={(items, method) => {
        console.log("Purchased:", items, "via", method);
      }}
      isLoggedIn={isLoggedIn}    // 👈 important
      onRequestLogin={() => {
        setAuthMode('login');
        setShowAuthModal(true);
      }}
    />
  );

      default:
        return <HomePage onStartJourney={() => setActiveSection('marketplace')} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                FIT-LEE
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
    activeSection === item.id
      ? 'text-cyan-400'
      : 'text-gray-400 hover:text-cyan-400'
  }`}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                      activeSection === item.id
                        ? 'bg-cyan-500/20 text-cyan-400 shadow-lg shadow-cyan-500/25'
                        : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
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
                    className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gray-800/50 border border-gray-700/50 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-300 group"
                  >
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div className="hidden sm:block text-left">
                      <div className="text-sm font-medium text-white">{user?.name || 'User'}</div>
                    </div>
                  </button>

                  {/* Settings Dropdown */}
                  <div className="relative group">
                    <button className="p-2 rounded-lg bg-gray-800/50 border border-gray-700/50 hover:border-gray-600/50 transition-colors">
                      <Settings className="w-4 h-4 text-gray-400" />
                    </button>
                    <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="py-1">
                        <button
                          onClick={() => setShowProfileModal(true)}
                          className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-cyan-400 transition-colors flex items-center space-x-2"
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
                    className="px-4 py-2 text-sm text-gray-300 hover:text-cyan-400 transition-colors"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => handleAuth('signup')}
                    className="px-4 py-2 text-sm bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg hover:from-cyan-400 hover:to-purple-500 transition-all duration-300 shadow-lg shadow-cyan-500/25"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-cyan-500/20 bg-black/90">
          <div className="flex justify-around py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'marketplace') {
                      if (isLoggedIn) {
                        setActiveSection('marketplace');
                      } else {
                        setAuthMode('login');
                        setShowAuthModal(true);
                      }
                    } else {
                      setActiveSection(item.id);
                    }
                  }}
                  className={`flex flex-row items-center space-x-2 p-2 rounded-lg transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-cyan-400'
                      : 'text-gray-400 hover:text-cyan-400'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        {renderContent()}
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
  );
}

export default App;
