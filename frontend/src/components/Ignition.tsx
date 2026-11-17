import React, { useState, useEffect } from 'react';
import { Trophy, Upload, Calendar, Target, Award, Star, Flame, Play, Brain, Zap, Camera, Video, BarChart3, TrendingUp, Medal, Crown, Gem, Shield, Sword, Heart, Activity, Timer, Users, Globe, Sparkles, Rocket, CloudLightning as Lightning, X } from 'lucide-react';

interface NFTReward {
  id: string;
  title: string;
  description: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary' | 'Mythical';
  points: number;
  image: string;
  value: string;
}

const NFTRewardModal: React.FC<{
  reward: NFTReward;
  isVisible: boolean;
  onClose: () => void;
}> = ({ reward, isVisible, onClose }) => {
  if (!isVisible) return null;

  const rarityColors = {
    Common: 'from-gray-400 to-gray-600',
    Rare: 'from-blue-400 to-blue-600',
    Epic: 'from-purple-400 to-purple-600',
    Legendary: 'from-yellow-400 to-orange-600',
    Mythical: 'from-purple-600 via-pink-500 to-yellow-400'
  };

  const rarityBorders = {
    Common: 'border-gray-400/50',
    Rare: 'border-blue-400/50',
    Epic: 'border-purple-400/50',
    Legendary: 'border-yellow-400/50',
    Mythical: 'border-purple-400/50'
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm animate-fade-in">
      <div className="relative max-w-md w-full">
        {/* Celebration effects */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(25)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-ping opacity-70"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random()}s`
              }}
            />
          ))}
        </div>

        <div className={`relative bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 rounded-2xl p-8 border-2 ${rarityBorders[reward.rarity]} shadow-2xl transform animate-scale-in`}>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg bg-gray-700/50 hover:bg-red-500/20 transition-colors text-gray-300 hover:text-red-400 z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center mb-4">
              <Award className={`w-16 h-16 bg-gradient-to-r ${rarityColors[reward.rarity]} rounded-full p-3 text-white animate-pulse`} />
            </div>
            <h2 className="text-4xl font-bold text-white mb-2 animate-slide-up">
              🎉 Epic Reward!
            </h2>
            <p className="text-gray-300 animate-slide-up delay-100">
              You've earned a legendary NFT!
            </p>
          </div>

          {/* NFT Card */}
          <div className={`relative bg-gradient-to-br ${rarityColors[reward.rarity]} p-1 rounded-xl mb-6 animate-slide-up delay-200`}>
            <div className="bg-gray-800 rounded-lg p-6">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-cyan-400/20 to-purple-600/20 rounded-xl flex items-center justify-center text-6xl border border-cyan-500/30 animate-pulse">
                  {reward.image}
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{reward.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{reward.description}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${rarityColors[reward.rarity]} text-white text-sm font-bold`}>
                    {reward.rarity}
                  </div>
                  <div className="flex items-center space-x-1 text-yellow-400">
                    <Star className="w-5 h-5" />
                    <span className="font-bold">{reward.points} pts</span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-sm text-gray-400 mb-1">Estimated Value</p>
                  <p className="text-xl font-bold text-green-400">{reward.value}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={onClose}
            className="w-full py-4 px-6 rounded-lg font-semibold text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 transition-all duration-300 shadow-lg shadow-cyan-500/25 transform hover:scale-105"
          >
            Claim Reward & Continue
          </button>
        </div>
      </div>
    </div>
  );
};

const Ignition = ({ isLoggedIn, user }: { isLoggedIn: boolean; user: any }) => {
  const [selectedPlan, setSelectedPlan] = useState('');
  const [currentWorkout, setCurrentWorkout] = useState<any>(null);
  const [workoutProgress, setWorkoutProgress] = useState<any>({});
  const [showVideoUpload, setShowVideoUpload] = useState(false);
  const [showAIAnalysis, setShowAIAnalysis] = useState(false);
  const [uploadedVideo, setUploadedVideo] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [showNFTReward, setShowNFTReward] = useState(false);
  const [currentReward, setCurrentReward] = useState<NFTReward | null>(null);
  const [realTimeMetrics, setRealTimeMetrics] = useState({
    heartRate: 0,
    calories: 0,
    reps: 0,
    formScore: 0
  });
  const [aiCoachFeedback, setAiCoachFeedback] = useState('');
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState<any>(null);

  const userData = {
    level: 1,
    xp: 0,
    xpToNext: 1000,
    streak: 1,
    totalWorkouts: 0,
    powerLevel: 0,
    rank: 'Newbie',
    globalRank: '99999+',
    weeklyXP: 4000,
    perfectFormDays: 1,
    prCount: 0,
    nfts: [
      { id: 1, name: 'Legendary Beast', rarity: 'Mythical', image: '🐉', description: 'Achieved 50-day perfect streak', value: '2.5 ETH', animated: true },
      { id: 2, name: 'Form Perfectionist', rarity: 'Legendary', image: '💎', description: 'Perfect form for 30 consecutive days', value: '1.2 ETH', animated: true },
      { id: 3, name: 'Strength Titan', rarity: 'Epic', image: '⚡', description: 'Broke 10 personal records', value: '0.8 ETH', animated: false },
      { id: 4, name: 'Consistency Master', rarity: 'Epic', image: '🔥', description: '4-week workout streak', value: '0.6 ETH', animated: false },
      { id: 5, name: 'AI Whisperer', rarity: 'Rare', image: '🤖', description: 'Completed 100 AI-guided workouts', value: '0.3 ETH', animated: false },
      { id: 6, name: 'Community Leader', rarity: 'Rare', image: '👑', description: 'Top 100 global ranking', value: '0.4 ETH', animated: false }
    ],
    achievements: [
      { name: 'TRAILBLAZERS', icon: '🏃', unlocked: true, progress: 45 }
    ]
  };

  const nftRewards: NFTReward[] = [
    {
      id: '1',
      title: 'Perfect Form Master',
      description: 'Achieved 95%+ form score on video analysis!',
      rarity: 'Legendary',
      points: 500,
      image: '💎',
      value: '1.2 ETH'
    },
    {
      id: '2',
      title: 'AI Training Elite',
      description: 'Completed first AI-analyzed workout video!',
      rarity: 'Epic',
      points: 300,
      image: '🤖',
      value: '0.8 ETH'
    },
    {
      id: '3',
      title: 'Form Warrior',
      description: 'Excellent technique demonstration!',
      rarity: 'Rare',
      points: 200,
      image: '⚡',
      value: '0.5 ETH'
    },
    {
      id: '4',
      title: 'Video Pioneer',
      description: 'First video upload achievement!',
      rarity: 'Common',
      points: 100,
      image: '🎬',
      value: '0.2 ETH'
    },
    {
      id: '5',
      title: 'Mythical Beast',
      description: 'Legendary performance with perfect execution!',
      rarity: 'Mythical',
      points: 1000,
      image: '🐉',
      value: '3.5 ETH'
    }
  ];

  const availablePlans = [
    { 
      id: 'ai-adaptive', 
      name: 'AI Adaptive Elite', 
      description: 'AI learns and adapts in real-time to your performance', 
      workouts: 6,
      difficulty: 'Advanced',
      features: ['Real-time AI coaching', 'Biometric integration', 'Form analysis'],
      premium: true
    },
    { 
      id: 'neural-optimization', 
      name: 'Neural Optimization Pro', 
      description: 'Advanced neural networks optimize every aspect', 
      workouts: 5,
      difficulty: 'Expert',
      features: ['Neural pattern recognition', 'Predictive analytics', 'Recovery optimization'],
      premium: true
    },
    { 
      id: 'quantum-fitness', 
      name: 'Quantum Fitness Protocol', 
      description: 'Cutting-edge quantum-inspired training algorithms', 
      workouts: 7,
      difficulty: 'Legendary',
      features: ['Quantum optimization', 'Multi-dimensional analysis', 'Future prediction'],
      premium: true
    },
    { 
      id: 'custom', 
      name: 'My Custom Plan', 
      description: 'Your personalized plan from Manual Generator', 
      workouts: 5,
      difficulty: 'Intermediate',
      features: ['Personalized', 'Goal-oriented', 'Flexible'],
      premium: false
    }
  ];

  const todayWorkout = {
    name: 'AI-Optimized Push Domination',
    difficulty: 'Elite',
    estimatedTime: '52 minutes',
    targetMuscles: ['Chest', 'Shoulders', 'Triceps'],
    aiPredictedPerformance: 94,
    exercises: [
      { 
        name: 'Neural-Guided Bench Press', 
        sets: 4, 
        reps: '6-8', 
        weight: '185 lbs', 
        completed: false,
        aiTips: 'Focus on controlled eccentric phase for maximum hypertrophy',
        formScore: 0,
        predictedRPE: 8.5,
        restTime: 120
      },
      { 
        name: 'AI-Tracked Incline Press', 
        sets: 3, 
        reps: '8-10', 
        weight: '75 lbs', 
        completed: false,
        aiTips: 'Maintain 45-degree angle for optimal chest activation',
        formScore: 0,
        predictedRPE: 7.5,
        restTime: 90
      },
      { 
        name: 'Biomechanical Tricep Dips', 
        sets: 3, 
        reps: '10-12', 
        weight: 'Bodyweight + 25lbs', 
        completed: false,
        aiTips: 'Keep torso upright to maximize tricep engagement',
        formScore: 0,
        predictedRPE: 8.0,
        restTime: 75
      },
      { 
        name: 'Explosive Push-up Variants', 
        sets: 2, 
        reps: '12-15', 
        weight: 'Bodyweight', 
        completed: false,
        aiTips: 'Explosive concentric, controlled eccentric for power development',
        formScore: 0,
        predictedRPE: 7.0,
        restTime: 60
      }
    ]
  };

  const leaderboardData = [
    { rank: 1, name: 'Alex Thunder', level: 32, xp: 15420, avatar: '⚡', country: 'USA' },
    { rank: 2, name: 'Sarah Beast', level: 31, xp: 14890, avatar: '🔥', country: 'UK' },
    { rank: 3, name: 'Mike Titan', level: 30, xp: 14200, avatar: '💪', country: 'Canada' },
    { rank: 127, name: 'You', level: userData.level, xp: userData.xp, avatar: '🚀', country: 'Your Country' }
  ];

  useEffect(() => {
    if (currentWorkout) {
      const interval = setInterval(() => {
        setRealTimeMetrics(prev => ({
          heartRate: 120 + Math.floor(Math.random() * 40),
          calories: prev.calories + Math.floor(Math.random() * 3),
          reps: prev.reps,
          formScore: 85 + Math.floor(Math.random() * 15)
        }));
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [currentWorkout]);

  const handleStartWorkout = () => {
    setCurrentWorkout(todayWorkout);
    setAiCoachFeedback("AI Coach activated! I'm analyzing your movement patterns and will provide real-time feedback.");
  };

  const toggleExerciseComplete = (index: number) => {
    if (currentWorkout) {
      const updated = { ...currentWorkout };
      updated.exercises[index].completed = !updated.exercises[index].completed;
      updated.exercises[index].formScore = updated.exercises[index].completed ? 
        85 + Math.floor(Math.random() * 15) : 0;
      setCurrentWorkout(updated);
      
      if (updated.exercises[index].completed) {
        const xpGained = Math.floor(Math.random() * 50) + 25;
        setAiCoachFeedback(`Excellent form! +${xpGained} XP earned. Your neural patterns show optimal muscle activation.`);
      }
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Mythical': return 'from-purple-600 via-pink-500 to-yellow-400';
      case 'Legendary': return 'from-yellow-400 to-orange-500';
      case 'Epic': return 'from-purple-400 to-pink-500';
      case 'Rare': return 'from-blue-400 to-cyan-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Legendary': return 'text-purple-400 border-purple-500/50';
      case 'Expert': return 'text-red-400 border-red-500/50';
      case 'Advanced': return 'text-orange-400 border-orange-500/50';
      case 'Intermediate': return 'text-blue-400 border-blue-500/50';
      default: return 'text-green-400 border-green-500/50';
    }
  };

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['video/mp4', 'video/mov', 'video/avi', 'video/quicktime'];
      if (!allowedTypes.includes(file.type)) {
        alert('Please upload a valid video file (MP4, MOV, or AVI)');
        return;
      }
      
      
      const maxSize = 100 * 1024 * 1024; 
      if (file.size > maxSize) {
        alert('File size must be less than 100MB');
        return;
      }
      
      setUploadedVideo(file);
      processVideoUpload(file);
    }
  };

  const processVideoUpload = async (file: File) => {
    setIsUploading(true);
    setUploadProgress(0);
    
    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + Math.random() * 15;
        });
      }, 200);
      
      // Simulate API call for video analysis
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      // Simulate AI analysis results
      const overallScore = 75 + Math.floor(Math.random() * 25); // 75-100%
      const mockAnalysis = {
        overallScore,
        formAnalysis: {
          posture: 92,
          range_of_motion: 85,
          tempo: 89,
          stability: 84
        },
        recommendations: [
          'Maintain neutral spine throughout the movement',
          'Increase depth of squat by 2-3 inches for better glute activation',
          'Control the eccentric phase for better muscle engagement'
        ],
        detectedExercise: 'Barbell Back Squat',
        reps_counted: 8,
        estimated_weight: '185 lbs',
        calories_burned: 12,
        nft_eligible: true,
        nft_reward: 'Perfect Form Warrior'
      };
      
      setAnalysisResults(mockAnalysis);
      
      // Determine NFT reward based on performance
      let selectedReward: NFTReward;
      if (overallScore >= 95) {
        selectedReward = nftRewards.find(r => r.rarity === 'Mythical') || nftRewards[4];
      } else if (overallScore >= 90) {
        selectedReward = nftRewards.find(r => r.rarity === 'Legendary') || nftRewards[0];
      } else if (overallScore >= 80) {
        selectedReward = nftRewards.find(r => r.rarity === 'Epic') || nftRewards[1];
      } else if (overallScore >= 70) {
        selectedReward = nftRewards.find(r => r.rarity === 'Rare') || nftRewards[2];
      } else {
        selectedReward = nftRewards.find(r => r.rarity === 'Common') || nftRewards[3];
      }
      
      setCurrentReward(selectedReward);
      setAiCoachFeedback(`Outstanding analysis complete! Overall score: ${mockAnalysis.overallScore}%. You've earned the "${selectedReward.title}" NFT!`);
      
      // Show NFT reward popup after a short delay
      setTimeout(() => {
        setShowNFTReward(true);
      }, 1000);
      
    } catch (error) {
      console.error('Upload error:', error);
      alert('Error uploading video. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  const resetVideoUpload = () => {
    setUploadedVideo(null);
    setIsUploading(false);
    setUploadProgress(0);
    setAnalysisResults(null);
    setShowNFTReward(false);
    setCurrentReward(null);
  };

  const closeNFTReward = () => {
    setShowNFTReward(false);
    setCurrentReward(null);
    // Optionally close the video upload modal too
    setTimeout(() => {
      setShowVideoUpload(false);
    }, 500);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-gray-800/30 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-12">
            <Rocket className="w-20 h-20 text-cyan-400 mx-auto mb-6 animate-pulse" />
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Login to Access Ignition Elite
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Unlock the most advanced AI-powered fitness experience with real-time coaching, NFT rewards, and quantum optimization!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-400 via-red-500 to-purple-600 bg-clip-text text-transparent">
                Ignition Elite
              </span>
            </h1>
            <p className="text-xl text-gray-400">
              Next-generation AI fitness with quantum optimization & NFT rewards
            </p>
            <div className="flex items-center justify-center space-x-6 mt-6">
              <div className="flex items-center space-x-2">
                <Lightning className="w-5 h-5 text-yellow-400" />
                <span className="text-yellow-400 font-semibold">Power Level: {userData.powerLevel}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Crown className="w-5 h-5 text-purple-400" />
                <span className="text-purple-400 font-semibold">{userData.rank}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Globe className="w-5 h-5 text-cyan-400" />
                <span className="text-cyan-400 font-semibold">Global Rank #{userData.globalRank}</span>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-4 gap-6">
            
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-orange-500/30 rounded-2xl p-6 shadow-2xl">
                <h3 className="text-xl font-semibold mb-4 text-orange-400 flex items-center">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Elite Progress
                </h3>
                
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-300 font-semibold">Level {userData.level}</span>
                    <span className="text-gray-400">{userData.xp}/{userData.xp + userData.xpToNext} XP</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-orange-400 via-red-500 to-purple-600 h-4 rounded-full transition-all duration-1000 shadow-lg"
                      style={{ width: `${(userData.xp / (userData.xp + userData.xpToNext)) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-lg p-3 text-center border border-orange-500/30">
                    <Flame className="w-6 h-6 text-orange-400 mx-auto mb-1" />
                    <div className="text-lg font-bold text-orange-400">{userData.streak}</div>
                    <div className="text-xs text-gray-400">Epic Streak</div>
                  </div>
                  <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg p-3 text-center border border-cyan-500/30">
                    <Target className="w-6 h-6 text-cyan-400 mx-auto mb-1" />
                    <div className="text-lg font-bold text-cyan-400">{userData.totalWorkouts}</div>
                    <div className="text-xs text-gray-400">Workouts</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg p-3 text-center border border-purple-500/30">
                    <Medal className="w-6 h-6 text-purple-400 mx-auto mb-1" />
                    <div className="text-lg font-bold text-purple-400">{userData.prCount}</div>
                    <div className="text-xs text-gray-400">PRs</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-lg p-3 text-center border border-green-500/30">
                    <Shield className="w-6 h-6 text-green-400 mx-auto mb-1" />
                    <div className="text-lg font-bold text-green-400">{userData.perfectFormDays}</div>
                    <div className="text-xs text-gray-400">Perfect Form</div>
                  </div>
                </div>

                <button
                  onClick={() => setShowLeaderboard(true)}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-semibold transition-all duration-300 hover:from-purple-400 hover:to-pink-500 shadow-lg shadow-purple-500/25 flex items-center justify-center space-x-2"
                >
                  <Trophy className="w-5 h-5" />
                  <span>Global Leaderboard</span>
                </button>
              </div>

              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 shadow-2xl">
                <h3 className="text-xl font-semibold mb-4 text-purple-400 flex items-center">
                  <Brain className="w-5 h-5 mr-2" />
                  AI Training Plans
                </h3>
                <div className="space-y-3">
                  {availablePlans.map((plan) => (
                    <button
                      key={plan.id}
                      onClick={() => setSelectedPlan(plan.id)}
                      className={`w-full p-4 rounded-lg border-2 transition-all duration-300 text-left relative overflow-hidden ${
                        selectedPlan === plan.id
                          ? 'border-purple-400 bg-purple-500/10 shadow-lg shadow-purple-500/25'
                          : 'border-gray-600 hover:border-purple-500/50 hover:bg-purple-500/5'
                      }`}
                    >
                      {plan.premium && (
                        <div className="absolute top-2 right-2">
                          <Crown className="w-4 h-4 text-yellow-400" />
                        </div>
                      )}
                      <div className="font-semibold text-gray-200 mb-1">{plan.name}</div>
                      <div className="text-sm text-gray-400 mb-2">{plan.description}</div>
                      <div className="flex items-center justify-between">
                        <span className={`text-xs px-2 py-1 rounded border ${getDifficultyColor(plan.difficulty)}`}>
                          {plan.difficulty}
                        </span>
                        <span className="text-xs text-purple-400">{plan.workouts}/week</span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {plan.features.slice(0, 2).map((feature, idx) => (
                          <span key={idx} className="text-xs bg-gray-700/50 px-2 py-1 rounded text-gray-300">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 shadow-2xl">
                <h3 className="text-xl font-semibold mb-4 text-yellow-400 flex items-center">
                  <Gem className="w-5 h-5 mr-2" />
                  Elite NFT Vault
                </h3>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {userData.nfts.map((nft) => (
                    <div key={nft.id} className="relative group">
                      <div className={`w-full aspect-square bg-gradient-to-br ${getRarityColor(nft.rarity)} rounded-lg flex items-center justify-center text-2xl cursor-pointer hover:scale-105 transition-transform shadow-lg ${nft.animated ? 'animate-pulse' : ''}`}>
                        {nft.image}
                      </div>
                      <div className="absolute inset-0 bg-black/90 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex flex-col items-center justify-center p-1">
                        <div className="text-xs font-bold text-white text-center">{nft.name}</div>
                        <div className="text-xs text-gray-300 text-center">{nft.rarity}</div>
                        <div className="text-xs text-green-400 text-center font-semibold">{nft.value}</div>
                      </div>
                    </div>
                  ))}
                  <div className="w-full aspect-square border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center text-gray-500 hover:border-yellow-500/50 transition-colors">
                    <span className="text-2xl">+</span>
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-400 mb-2">Total Portfolio Value</p>
                  <p className="text-lg font-bold text-yellow-400">5.8 ETH</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-8 shadow-2xl">
                {!currentWorkout ? (
                  <div className="text-center py-12">
                    <div className="relative mb-8">
                      <Play className="w-20 h-20 text-cyan-400 mx-auto animate-pulse" />
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                        <Zap className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <h3 className="text-3xl font-semibold mb-4 text-cyan-400">Ready for Elite Training?</h3>
                    <p className="text-gray-400 mb-8">AI-powered workout with real-time coaching and biometric analysis</p>
                    
                    <div className="bg-gradient-to-br from-gray-700/50 to-gray-800/50 rounded-xl p-6 mb-8 border border-cyan-500/20">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-xl font-semibold text-gray-200">{todayWorkout.name}</h4>
                        <span className={`px-3 py-1 rounded-full text-sm border ${getDifficultyColor(todayWorkout.difficulty)}`}>
                          {todayWorkout.difficulty}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="text-center">
                          <Timer className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                          <p className="text-sm text-gray-400">{todayWorkout.estimatedTime}</p>
                        </div>
                        <div className="text-center">
                          <Activity className="w-5 h-5 text-green-400 mx-auto mb-1" />
                          <p className="text-sm text-gray-400">{todayWorkout.exercises.length} exercises</p>
                        </div>
                        <div className="text-center">
                          <Brain className="w-5 h-5 text-purple-400 mx-auto mb-1" />
                          <p className="text-sm text-gray-400">{todayWorkout.aiPredictedPerformance}% predicted</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {todayWorkout.targetMuscles.map((muscle, idx) => (
                          <span key={idx} className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm border border-cyan-500/30">
                            {muscle}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={handleStartWorkout}
                      disabled={!selectedPlan}
                      className="px-12 py-4 bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-500 rounded-xl font-semibold text-lg transition-all duration-300 hover:from-cyan-400 hover:via-purple-500 hover:to-pink-400 disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl shadow-cyan-500/25 transform hover:scale-105"
                    >
                      {selectedPlan ? (
                        <span className="flex items-center space-x-2">
                          <Rocket className="w-6 h-6" />
                          <span>Ignite Elite Training</span>
                        </span>
                      ) : (
                        'Select AI Plan First'
                      )}
                    </button>
                  </div>
                ) : (
                  <div>
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-2xl font-semibold text-cyan-400 mb-2">{currentWorkout.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span className="flex items-center space-x-1">
                          <Heart className="w-4 h-4 text-red-400" />
                          <span>{realTimeMetrics.heartRate} BPM</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Flame className="w-4 h-4 text-orange-400" />
                          <span>{realTimeMetrics.calories} cal</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Target className="w-4 h-4 text-green-400" />
                          <span>Form: {realTimeMetrics.formScore}%</span>
                        </span>
                      </div>
                    </div>
                      <div className="flex space-x-3">
                        <button
                          onClick={() => setShowVideoUpload(true)}
                          className="px-4 py-2 bg-purple-500/20 border border-purple-500/50 rounded-lg hover:bg-purple-500/30 transition-colors flex items-center space-x-2"
                        >
                          <Video className="w-4 h-4" />
                          <span>AI Analysis</span>
                        </button>
                        <button
                          onClick={() => setShowAIAnalysis(true)}
                          className="px-4 py-2 bg-blue-500/20 border border-blue-500/50 rounded-lg hover:bg-blue-500/30 transition-colors flex items-center space-x-2"
                        >
                          <BarChart3 className="w-4 h-4" />
                          <span>Metrics</span>
                        </button>
                        <button
                          onClick={() => setCurrentWorkout(null)}
                          className="px-4 py-2 bg-green-500/20 border border-green-500/50 rounded-lg hover:bg-green-500/30 transition-colors flex items-center space-x-2"
                        >
                          <Trophy className="w-4 h-4" />
                          <span>Complete</span>
                        </button>
                      </div>
                    </div>

                    {aiCoachFeedback && (
                      <div className="mb-6 p-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-lg">
                        <div className="flex items-start space-x-3">
                          <Brain className="w-6 h-6 text-blue-400 mt-1" />
                          <div>
                            <h4 className="font-semibold text-blue-400 mb-1">AI Coach</h4>
                            <p className="text-gray-300">{aiCoachFeedback}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="space-y-4">
                      {currentWorkout.exercises.map((exercise: any, index: number) => (
                        <div
                          key={index}
                          className={`p-6 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                            exercise.completed
                              ? 'border-green-400 bg-gradient-to-r from-green-500/10 to-emerald-500/10 shadow-lg shadow-green-500/25'
                              : selectedExercise === index
                              ? 'border-cyan-400 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 shadow-lg shadow-cyan-500/25'
                              : 'border-gray-600 hover:border-cyan-500/50 hover:bg-cyan-500/5'
                          }`}
                          onClick={() => setSelectedExercise(selectedExercise === index ? null : index)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-3">
                                <h4 className="text-lg font-semibold text-gray-200">{exercise.name}</h4>
                                {exercise.completed && <Trophy className="w-5 h-5 text-yellow-400" />}
                              </div>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                <div className="flex items-center space-x-2">
                                  <Target className="w-4 h-4 text-cyan-400" />
                                  <span className="text-gray-400">{exercise.sets} sets • {exercise.reps} reps</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Sword className="w-4 h-4 text-orange-400" />
                                  <span className="text-gray-400">{exercise.weight}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Activity className="w-4 h-4 text-purple-400" />
                                  <span className="text-gray-400">RPE: {exercise.predictedRPE}</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Timer className="w-4 h-4 text-blue-400" />
                                  <span className="text-gray-400">{exercise.restTime}s rest</span>
                                </div>
                              </div>
                              {selectedExercise === index && (
                                <div className="mt-4 p-3 bg-gray-700/30 rounded-lg">
                                  <div className="flex items-start space-x-2">
                                    <Brain className="w-4 h-4 text-blue-400 mt-1" />
                                    <p className="text-sm text-gray-300">{exercise.aiTips}</p>
                                  </div>
                                  {exercise.formScore > 0 && (
                                    <div className="mt-3">
                                      <div className="flex items-center justify-between mb-1">
                                        <span className="text-sm text-gray-400">Form Score</span>
                                        <span className="text-sm font-semibold text-green-400">{exercise.formScore}%</span>
                                      </div>
                                      <div className="w-full bg-gray-600 rounded-full h-2">
                                        <div 
                                          className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full transition-all duration-500"
                                          style={{ width: `${exercise.formScore}%` }}
                                        ></div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleExerciseComplete(index);
                              }}
                              className={`w-12 h-12 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                                exercise.completed
                                  ? 'border-green-400 bg-green-500/20 text-green-400 shadow-lg shadow-green-500/25'
                                  : 'border-gray-500 hover:border-cyan-400 text-gray-500 hover:text-cyan-400 hover:bg-cyan-500/10'
                              }`}
                            >
                              {exercise.completed ? <Trophy className="w-6 h-6" /> : <Play className="w-5 h-5" />}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-8 p-6 bg-gradient-to-r from-gray-700/30 to-gray-800/30 rounded-xl border border-gray-600/50">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-lg font-semibold text-gray-300">Elite Progress</span>
                        <span className="text-gray-400">
                          {currentWorkout.exercises.filter((e: any) => e.completed).length}/{currentWorkout.exercises.length} completed
                        </span>
                      </div>
                      <div className="w-full bg-gray-600 rounded-full h-4 overflow-hidden">
                        <div 
                          className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 h-4 rounded-full transition-all duration-500 shadow-lg"
                          style={{ 
                            width: `${(currentWorkout.exercises.filter((e: any) => e.completed).length / currentWorkout.exercises.length) * 100}%` 
                          }}
                        ></div>
                      </div>
                      <div className="mt-4 grid grid-cols-4 gap-4 text-center">
                        <div>
                          <div className="text-lg font-bold text-cyan-400">{realTimeMetrics.calories}</div>
                          <div className="text-xs text-gray-400">Calories</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-red-400">{realTimeMetrics.heartRate}</div>
                          <div className="text-xs text-gray-400">Avg HR</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-green-400">{realTimeMetrics.formScore}%</div>
                          <div className="text-xs text-gray-400">Form</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-purple-400">
                            {Math.floor((currentWorkout.exercises.filter((e: any) => e.completed).length / currentWorkout.exercises.length) * 100)}%
                          </div>
                          <div className="text-xs text-gray-400">Complete</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {showVideoUpload && (
            <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-purple-500/30 rounded-2xl p-8 max-w-lg w-full shadow-2xl">
                <h3 className="text-2xl font-semibold mb-6 text-purple-400 flex items-center">
                  <Camera className="w-6 h-6 mr-2" />
                  AI Form Analysis
                </h3>
                
                {!uploadedVideo && !isUploading ? (
                  <>
                    <p className="text-gray-300 mb-6">Upload your workout video for advanced AI form analysis and earn exclusive NFT rewards!</p>
                    
                    <label className="block">
                      <input
                        type="file"
                        accept="video/mp4,video/mov,video/avi,video/quicktime"
                        onChange={handleVideoUpload}
                        className="hidden"
                      />
                      <div className="border-2 border-dashed border-purple-500/50 rounded-xl p-8 text-center mb-6 hover:border-purple-400/70 transition-colors cursor-pointer">
                        <Upload className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                        <p className="text-gray-400 mb-2">Drop your video here or click to browse</p>
                        <p className="text-sm text-gray-500">Max 100MB • MP4, MOV, AVI • AI will analyze in real-time</p>
                      </div>
                    </label>
                  </>
                ) : (
                  <div className="mb-6">
                    {uploadedVideo && (
                      <div className="mb-4 p-4 bg-gray-700/30 rounded-lg">
                        <div className="flex items-center space-x-3 mb-2">
                          <Video className="w-5 h-5 text-purple-400" />
                          <span className="text-gray-200 font-medium">{uploadedVideo.name}</span>
                        </div>
                        <div className="text-sm text-gray-400">
                          Size: {(uploadedVideo.size / (1024 * 1024)).toFixed(2)} MB
                        </div>
                      </div>
                    )}
                    
                    {isUploading && (
                      <div className="mb-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-300">
                            {uploadProgress < 100 ? 'Uploading & Analyzing...' : 'Analysis Complete!'}
                          </span>
                          <span className="text-purple-400 font-semibold">{Math.round(uploadProgress)}%</span>
                        </div>
                        <div className="w-full bg-gray-600 rounded-full h-3 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-300"
                            style={{ width: `${uploadProgress}%` }}
                          ></div>
                        </div>
                        {uploadProgress < 100 && (
                          <p className="text-sm text-gray-400 mt-2">AI is analyzing your form and movement patterns...</p>
                        )}
                      </div>
                    )}
                    
                    {analysisResults && (
                      <div className="bg-gradient-to-br from-green-500/10 to-blue-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                        <h4 className="font-semibold text-green-400 mb-3 flex items-center">
                          <Trophy className="w-5 h-5 mr-2" />
                          Analysis Results
                        </h4>
                        <div className="grid grid-cols-2 gap-3 mb-3">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-400">{analysisResults.overallScore}%</div>
                            <div className="text-xs text-gray-400">Overall Score</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-400">{analysisResults.reps_counted}</div>
                            <div className="text-xs text-gray-400">Reps Detected</div>
                          </div>
                        </div>
                        <div className="text-sm text-gray-300 mb-2">
                          <strong>Exercise:</strong> {analysisResults.detectedExercise}
                        </div>
                        <div className="text-sm text-gray-300 mb-3">
                          <strong>Estimated Weight:</strong> {analysisResults.estimated_weight}
                        </div>
                        {analysisResults.nft_eligible && currentReward && (
                          <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-3">
                            <div className="flex items-center space-x-2">
                              <Gem className="w-5 h-5 text-yellow-400" />
                              <span className="text-yellow-400 font-semibold">NFT Reward Unlocked!</span>
                            </div>
                            <div className="text-sm text-gray-300 mt-1">{currentReward.title}</div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div className="bg-gray-700/30 rounded-lg p-4 mb-6">
                  <h4 className="font-semibold text-gray-200 mb-2">AI Analysis Features:</h4>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Real-time form correction</li>
                    <li>• Biomechanical analysis</li>
                    <li>• Performance optimization</li>
                    <li>• NFT reward eligibility</li>
                  </ul>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={() => setShowVideoUpload(false)}
                    className="flex-1 px-4 py-3 border border-gray-600 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    {analysisResults ? 'Close' : 'Cancel'}
                  </button>
                  {!analysisResults && !isUploading && (
                    <button 
                      onClick={resetVideoUpload}
                      className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg hover:from-purple-400 hover:to-pink-500 transition-all duration-300 shadow-lg shadow-purple-500/25"
                    >
                      Upload Another
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {showLeaderboard && (
            <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-yellow-500/30 rounded-2xl p-8 max-w-2xl w-full shadow-2xl">
                <h3 className="text-2xl font-semibold mb-6 text-yellow-400 flex items-center">
                  <Trophy className="w-6 h-6 mr-2" />
                  Global Elite Leaderboard
                </h3>
                
                <div className="space-y-3 mb-6">
                  {leaderboardData.map((player, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-between p-4 rounded-lg ${
                        player.name === 'You' 
                          ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/50' 
                          : 'bg-gray-700/30'
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          player.rank <= 3 ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black' : 'bg-gray-600 text-gray-300'
                        }`}>
                          {player.rank <= 3 ? '👑' : player.rank}
                        </div>
                        <div className="text-2xl">{player.avatar}</div>
                        <div>
                          <div className="font-semibold text-gray-200">{player.name}</div>
                          <div className="text-sm text-gray-400">Level {player.level} • {player.country}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-yellow-400">{player.xp.toLocaleString()} XP</div>
                        <div className="text-sm text-gray-400">#{player.rank}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setShowLeaderboard(false)}
                  className="w-full px-4 py-3 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-lg hover:from-yellow-400 hover:to-orange-500 transition-all duration-300 shadow-lg shadow-yellow-500/25"
                >
                  Close Leaderboard
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* NFT Reward Modal */}
      {currentReward && (
        <NFTRewardModal
          reward={currentReward}
          isVisible={showNFTReward}
          onClose={closeNFTReward}
        />
      )}
    </>
  );
};

export default Ignition;