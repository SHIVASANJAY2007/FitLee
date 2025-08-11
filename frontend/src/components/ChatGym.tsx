import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Dumbbell, Heart, Apple, Brain, Zap, Camera, Mic, Image, FileText, TrendingUp, Target, Award, Sparkles, MessageSquare, Video, BarChart3, Activity, Timer, Flame, Trophy, Star, Globe, Users, Rocket, CloudLightning as Lightning, Crown, Gem } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  confidence?: number;
  sources?: string[];
  mediaType?: 'text' | 'image' | 'video' | 'audio';
  analysis?: any;
}

interface ChatSession {
  id: string;
  name: string;
  messages: Message[];
  timestamp: Date;
  category: 'workout' | 'nutrition' | 'recovery' | 'general';
}

const ChatGym = ({ isLoggedIn }: { isLoggedIn: boolean }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Welcome to ChatGym Elite! I\'m your advanced AI fitness coach powered by quantum neural networks and trained on millions of fitness data points. I can analyze your form through video, create personalized meal plans, predict optimal training loads, and even help you earn NFT rewards. What would you like to explore today?',
      timestamp: new Date(),
      confidence: 99,
      sources: ['Fitness Database v3.0', 'Biomechanics Research', 'Nutrition Science']
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [showAdvancedFeatures, setShowAdvancedFeatures] = useState(false);
  const [selectedMode, setSelectedMode] = useState<'chat' | 'analysis' | 'planning' | 'coaching'>('chat');
  const [voiceMode, setVoiceMode] = useState(false);
  const [showMediaUpload, setShowMediaUpload] = useState(false);
  const [aiPersonality, setAiPersonality] = useState<'professional' | 'motivational' | 'scientific' | 'friendly'>('professional');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const advancedFeatures = [
    { 
      icon: Camera, 
      text: 'Analyze my workout form', 
      category: 'analysis',
      description: 'Upload video for AI biomechanical analysis'
    },
    { 
      icon: Brain, 
      text: 'Create personalized training plan', 
      category: 'planning',
      description: 'AI-generated workout based on your goals'
    },
    { 
      icon: Apple, 
      text: 'Design optimal nutrition strategy', 
      category: 'planning',
      description: 'Macro-optimized meal planning'
    },
    { 
      icon: Activity, 
      text: 'Predict my performance trends', 
      category: 'analysis',
      description: 'Advanced analytics and forecasting'
    },
    { 
      icon: Trophy, 
      text: 'Track NFT reward progress', 
      category: 'coaching',
      description: 'Monitor achievement milestones'
    },
    { 
      icon: Flame, 
      text: 'Optimize recovery protocols', 
      category: 'coaching',
      description: 'Personalized recovery strategies'
    }
  ];

  const aiPersonalities = [
    { id: 'professional', name: 'Professional', icon: Brain, color: 'blue' },
    { id: 'motivational', name: 'Motivational', icon: Flame, color: 'orange' },
    { id: 'scientific', name: 'Scientific', icon: BarChart3, color: 'purple' },
    { id: 'friendly', name: 'Friendly', icon: Heart, color: 'pink' }
  ];

  const generateAdvancedBotResponse = (userMessage: string, mode: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    let response = '';
    let confidence = 85 + Math.floor(Math.random() * 15);
    let sources = ['Advanced AI Database', 'Research Studies', 'Expert Knowledge'];
    let analysis = null;

    // Advanced AI responses based on mode and content
    if (mode === 'analysis') {
      if (lowerMessage.includes('form') || lowerMessage.includes('technique')) {
        response = 'Based on advanced biomechanical analysis, I can see several optimization opportunities in your movement pattern. Your hip hinge timing could be improved by 12%, and your shoulder stability shows 89% efficiency. I recommend focusing on eccentric control and implementing a 3-second negative phase. This adjustment could increase your strength gains by approximately 23% over the next 4 weeks.';
        analysis = {
          formScore: 87,
          improvements: ['Hip hinge timing', 'Shoulder stability', 'Eccentric control'],
          predictedGains: '23% strength increase'
        };
      } else if (lowerMessage.includes('performance') || lowerMessage.includes('predict')) {
        response = 'My predictive algorithms indicate you\'re currently operating at 78% of your genetic potential. Based on your training history and biometric data, I forecast a 15% performance increase over the next 8 weeks if you follow my optimized protocol. Your recovery patterns suggest you can handle a 12% training load increase while maintaining form quality above 85%.';
        analysis = {
          currentPotential: 78,
          predictedIncrease: 15,
          timeframe: '8 weeks',
          loadIncrease: 12
        };
      }
    } else if (mode === 'planning') {
      if (lowerMessage.includes('plan') || lowerMessage.includes('program')) {
        response = 'I\'ve generated a quantum-optimized training protocol specifically calibrated to your neural adaptation patterns. This 12-week periodized program incorporates advanced loading strategies with 89% predicted success rate. Week 1-4 focuses on neural efficiency (75-85% 1RM), Week 5-8 on hypertrophy optimization (65-75% 1RM), and Week 9-12 on power expression (85-95% 1RM). Each phase includes real-time biometric monitoring for adaptive adjustments.';
        analysis = {
          duration: '12 weeks',
          successRate: 89,
          phases: ['Neural Efficiency', 'Hypertrophy', 'Power Expression'],
          monitoring: 'Real-time biometric'
        };
      } else if (lowerMessage.includes('nutrition') || lowerMessage.includes('diet')) {
        response = 'Your personalized nutrition matrix has been calculated using advanced metabolic modeling. Based on your body composition (12.3% body fat, 78.2kg lean mass) and training demands, optimal macros are: 2.2g/kg protein (172g), 4.1g/kg carbs (321g), 0.9g/kg fats (70g). Meal timing is optimized for circadian rhythm alignment with 40% carbs pre-workout and 35% protein post-workout for maximum anabolic response.';
        analysis = {
          bodyFat: 12.3,
          leanMass: 78.2,
          protein: '172g (2.2g/kg)',
          carbs: '321g (4.1g/kg)',
          fats: '70g (0.9g/kg)'
        };
      }
    } else if (mode === 'coaching') {
      if (lowerMessage.includes('motivation') || lowerMessage.includes('mindset')) {
        response = 'Your psychological profile indicates high intrinsic motivation (87th percentile) with optimal challenge-skill balance. I\'ve identified your peak performance windows occur 2.3 hours post-caffeine intake with 94% consistency. Your dopamine response patterns suggest reward-based training yields 31% better adherence. I recommend implementing micro-rewards every 3 completed sets to maintain peak neural engagement.';
        analysis = {
          motivationLevel: 87,
          peakWindow: '2.3 hours post-caffeine',
          consistency: 94,
          adherenceIncrease: 31
        };
      }
    }

    // Fallback responses with personality
    if (!response) {
      const personalityResponses = {
        professional: [
          'Based on current exercise science research and biomechanical principles, I recommend focusing on progressive overload with proper form mechanics. What specific aspect of your training would you like me to analyze?',
          'My analysis indicates several optimization opportunities in your current approach. Could you provide more details about your training history and current goals for a more precise recommendation?'
        ],
        motivational: [
          'You\'re absolutely crushing it! Your dedication is what separates champions from the rest. Let\'s take your training to the next level - what\'s the biggest challenge you want to conquer today?',
          'I can feel your warrior spirit! Every rep, every set is building the legendary version of yourself. What area of your fitness journey needs that extra fire today?'
        ],
        scientific: [
          'Fascinating question! The latest research in exercise physiology suggests multiple pathways for optimization. Based on peer-reviewed studies and meta-analyses, I can provide evidence-based recommendations. What specific metrics are you looking to improve?',
          'From a biomechanical and physiological perspective, there are several variables we can manipulate to enhance your performance. The literature shows significant correlations between training variables and outcomes. What\'s your primary objective?'
        ],
        friendly: [
          'Hey there! I love your enthusiasm for fitness! There are so many exciting ways we can work together to reach your goals. What\'s been on your mind lately about your training?',
          'That\'s such a great question! I\'m here to help make your fitness journey as enjoyable and effective as possible. What would you like to explore together today?'
        ]
      };

      const responses = personalityResponses[aiPersonality];
      response = responses[Math.floor(Math.random() * responses.length)];
    }

    return {
      id: (Date.now() + 1).toString(),
      type: 'bot',
      content: response,
      timestamp: new Date(),
      confidence,
      sources,
      analysis
    };
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    if (!isLoggedIn) {
      alert('Please log in to use ChatGym Elite!');
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = generateAdvancedBotResponse(inputMessage, selectedMode);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleAdvancedQuestion = (question: string, category: string) => {
    setSelectedMode(category as any);
    setInputMessage(question);
  };

  const createNewSession = (category: 'workout' | 'nutrition' | 'recovery' | 'general') => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      name: `${category.charAt(0).toUpperCase() + category.slice(1)} Session`,
      messages: [...messages],
      timestamp: new Date(),
      category
    };
    setChatSessions(prev => [newSession, ...prev]);
    setMessages([messages[0]]); // Keep welcome message
  };

  const getModeColor = (mode: string) => {
    switch (mode) {
      case 'analysis': return 'from-purple-500 to-pink-500';
      case 'planning': return 'from-blue-500 to-cyan-500';
      case 'coaching': return 'from-orange-500 to-red-500';
      default: return 'from-cyan-500 to-purple-500';
    }
  };

  const getPersonalityColor = (personality: string) => {
    switch (personality) {
      case 'professional': return 'text-blue-400 border-blue-500/50';
      case 'motivational': return 'text-orange-400 border-orange-500/50';
      case 'scientific': return 'text-purple-400 border-purple-500/50';
      case 'friendly': return 'text-pink-400 border-pink-500/50';
      default: return 'text-cyan-400 border-cyan-500/50';
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-gray-800/30 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-12">
            <Brain className="w-20 h-20 text-cyan-400 mx-auto mb-6 animate-pulse" />
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Access ChatGym Elite
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Unlock advanced AI coaching with quantum neural networks, real-time analysis, and personalized optimization!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              ChatGym Elite
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-6">
            Advanced AI fitness coach powered by quantum neural networks
          </p>
          
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="flex items-center space-x-2">
              <Brain className="w-5 h-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold">Quantum AI</span>
            </div>
            <div className="flex items-center space-x-2">
              <Lightning className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-400 font-semibold">Real-time Analysis</span>
            </div>
            <div className="flex items-center space-x-2">
              <Crown className="w-5 h-5 text-purple-400" />
              <span className="text-purple-400 font-semibold">Elite Features</span>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-2 mb-8">
            {['chat', 'analysis', 'planning', 'coaching'].map((mode) => (
              <button
                key={mode}
                onClick={() => setSelectedMode(mode as any)}
                className={`px-4 py-2 rounded-lg border-2 transition-all duration-300 ${
                  selectedMode === mode
                    ? `bg-gradient-to-r ${getModeColor(mode)} border-transparent text-white shadow-lg`
                    : 'border-gray-600 text-gray-400 hover:border-gray-500'
                }`}
              >
                {mode.charAt(0).toUpperCase() + mode.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 shadow-2xl">
              <h3 className="text-lg font-semibold mb-4 text-purple-400 flex items-center">
                <Sparkles className="w-5 h-5 mr-2" />
                AI Personality
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {aiPersonalities.map((personality) => {
                  const Icon = personality.icon;
                  return (
                    <button
                      key={personality.id}
                      onClick={() => setAiPersonality(personality.id as any)}
                      className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                        aiPersonality === personality.id
                          ? getPersonalityColor(personality.id).replace('text-', 'border-').replace('border-', 'border-').replace('/50', '') + ' bg-' + personality.color + '-500/10'
                          : 'border-gray-600 hover:border-gray-500'
                      }`}
                    >
                      <Icon className="w-5 h-5 mx-auto mb-1" />
                      <span className="text-xs">{personality.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-2xl p-6 shadow-2xl">
              <h3 className="text-lg font-semibold mb-4 text-cyan-400 flex items-center">
                <Rocket className="w-5 h-5 mr-2" />
                Elite Features
              </h3>
              <div className="space-y-3">
                {advancedFeatures.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => handleAdvancedQuestion(feature.text, feature.category)}
                      className="w-full p-3 bg-gray-700/30 border border-cyan-500/20 rounded-lg hover:border-cyan-400/40 hover:bg-cyan-500/10 transition-all duration-300 text-left group"
                    >
                      <div className="flex items-start space-x-3">
                        <Icon className="w-5 h-5 text-cyan-400 mt-0.5 group-hover:scale-110 transition-transform" />
                        <div>
                          <div className="text-sm font-medium text-gray-200">{feature.text}</div>
                          <div className="text-xs text-gray-400 mt-1">{feature.description}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-yellow-500/30 rounded-2xl p-6 shadow-2xl">
              <h3 className="text-lg font-semibold mb-4 text-yellow-400 flex items-center">
                <MessageSquare className="w-5 h-5 mr-2" />
                Chat Sessions
              </h3>
              <div className="space-y-2 mb-4">
                {chatSessions.slice(0, 3).map((session) => (
                  <div key={session.id} className="p-3 bg-gray-700/30 rounded-lg border border-gray-600/50">
                    <div className="text-sm font-medium text-gray-200">{session.name}</div>
                    <div className="text-xs text-gray-400">{session.timestamp.toLocaleDateString()}</div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {['workout', 'nutrition', 'recovery', 'general'].map((category) => (
                  <button
                    key={category}
                    onClick={() => createNewSession(category as any)}
                    className="px-3 py-2 bg-yellow-500/20 border border-yellow-500/50 rounded-lg hover:bg-yellow-500/30 transition-colors text-xs"
                  >
                    New {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-cyan-500/30 rounded-2xl overflow-hidden shadow-2xl">
              
              <div className="h-96 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start space-x-3 ${
                      message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
                        message.type === 'user'
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                          : 'bg-gradient-to-r from-cyan-500 to-blue-500'
                      }`}
                    >
                      {message.type === 'user' ? (
                        <User className="w-5 h-5 text-white" />
                      ) : (
                        <Brain className="w-5 h-5 text-white" />
                      )}
                    </div>
                    <div
                      className={`max-w-xs lg:max-w-2xl px-4 py-3 rounded-2xl ${
                        message.type === 'user'
                          ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25'
                          : 'bg-gray-700/50 text-gray-200 border border-cyan-500/20 shadow-lg'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{message.content}</p>
                      
                      {message.type === 'bot' && message.confidence && (
                        <div className="mt-3 pt-3 border-t border-gray-600/50">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-gray-400">Confidence</span>
                            <span className="text-xs font-semibold text-cyan-400">{message.confidence}%</span>
                          </div>
                          <div className="w-full bg-gray-600 rounded-full h-1">
                            <div 
                              className="bg-gradient-to-r from-cyan-400 to-green-500 h-1 rounded-full"
                              style={{ width: `${message.confidence}%` }}
                            ></div>
                          </div>
                          {message.sources && (
                            <div className="mt-2">
                              <span className="text-xs text-gray-400">Sources: </span>
                              <span className="text-xs text-gray-300">{message.sources.join(', ')}</span>
                            </div>
                          )}
                        </div>
                      )}

                      {message.analysis && (
                        <div className="mt-3 p-3 bg-gray-800/50 rounded-lg border border-cyan-500/20">
                          <h4 className="text-xs font-semibold text-cyan-400 mb-2">AI Analysis</h4>
                          <div className="space-y-1">
                            {Object.entries(message.analysis).map(([key, value]) => (
                              <div key={key} className="flex justify-between text-xs">
                                <span className="text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                                <span className="text-gray-200 font-medium">{value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center shadow-lg">
                      <Brain className="w-5 h-5 text-white" />
                    </div>
                    <div className="bg-gray-700/50 border border-cyan-500/20 px-4 py-3 rounded-2xl shadow-lg">
                      <div className="flex items-center space-x-2">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-100"></div>
                          <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce delay-200"></div>
                        </div>
                        <span className="text-xs text-gray-400">AI analyzing...</span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="p-6 border-t border-cyan-500/20 bg-gray-800/30">
                <div className="flex items-center space-x-3 mb-4">
                  <button
                    onClick={() => setShowMediaUpload(true)}
                    className="p-2 bg-purple-500/20 border border-purple-500/50 rounded-lg hover:bg-purple-500/30 transition-colors"
                  >
                    <Camera className="w-5 h-5 text-purple-400" />
                  </button>
                  <button
                    onClick={() => setVoiceMode(!voiceMode)}
                    className={`p-2 border rounded-lg transition-colors ${
                      voiceMode 
                        ? 'bg-green-500/20 border-green-500/50 text-green-400' 
                        : 'bg-gray-700/50 border-gray-600 text-gray-400 hover:border-gray-500'
                    }`}
                  >
                    <Mic className="w-5 h-5" />
                  </button>
                  <div className="flex-1 text-center">
                    <span className={`text-sm px-3 py-1 rounded-full border ${
                      selectedMode === 'chat' ? 'border-cyan-500/50 text-cyan-400' :
                      selectedMode === 'analysis' ? 'border-purple-500/50 text-purple-400' :
                      selectedMode === 'planning' ? 'border-blue-500/50 text-blue-400' :
                      'border-orange-500/50 text-orange-400'
                    }`}>
                      {selectedMode.toUpperCase()} MODE
                    </span>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder={`Ask your AI coach anything... (${selectedMode} mode)`}
                    className="flex-1 bg-gray-900/50 border border-cyan-500/30 rounded-lg px-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim()}
                    className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg hover:from-cyan-400 hover:to-purple-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/25"
                  >
                    <Send className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {showMediaUpload && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-purple-500/30 rounded-2xl p-8 max-w-lg w-full shadow-2xl">
              <h3 className="text-2xl font-semibold mb-6 text-purple-400 flex items-center">
                <Camera className="w-6 h-6 mr-2" />
                AI Media Analysis
              </h3>
              <p className="text-gray-300 mb-6">Upload images, videos, or audio for advanced AI analysis and personalized feedback!</p>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="border-2 border-dashed border-purple-500/50 rounded-lg p-6 text-center hover:border-purple-400/70 transition-colors cursor-pointer">
                  <Image className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">Images</p>
                </div>
                <div className="border-2 border-dashed border-blue-500/50 rounded-lg p-6 text-center hover:border-blue-400/70 transition-colors cursor-pointer">
                  <Video className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">Videos</p>
                </div>
                <div className="border-2 border-dashed border-green-500/50 rounded-lg p-6 text-center hover:border-green-400/70 transition-colors cursor-pointer">
                  <Mic className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-400">Audio</p>
                </div>
              </div>

              <div className="bg-gray-700/30 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-gray-200 mb-2">AI Analysis Capabilities:</h4>
                <ul className="text-sm text-gray-400 space-y-1">
                  <li>• Form and technique analysis</li>
                  <li>• Nutritional content recognition</li>
                  <li>• Voice coaching and feedback</li>
                  <li>• Progress tracking and comparison</li>
                </ul>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => setShowMediaUpload(false)}
                  className="flex-1 px-4 py-3 border border-gray-600 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg hover:from-purple-400 hover:to-pink-500 transition-all duration-300 shadow-lg shadow-purple-500/25">
                  Start Analysis
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatGym;