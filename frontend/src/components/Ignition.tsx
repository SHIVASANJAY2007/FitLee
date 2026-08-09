import React, { useState, useEffect } from 'react';
import { Trophy, Upload, Target, Flame, Play, Brain, Zap, Camera, Video, Crown, Gem, Sword, Heart, Activity, Timer, Globe, Rocket, CloudLightning as Lightning, X, CheckCircle } from 'lucide-react';
import { Stagger, StaggerItem } from './ui/Stagger';
import { fireRewardConfetti, fireConfetti } from './ui/confetti';
import { ComboCounter } from './ui/ComboCounter';
import { RestTimer } from './ui/RestTimer';
import { TapCounter } from './ui/TapCounter';
import { BarbellLoader } from './ui/BarbellLoader';
import { TrophyDraw } from './ui/TrophyDraw';
import { LevelUpBurst } from './ui/LevelUpBurst';
import { MagneticButton } from './ui/MagneticButton';

interface IgnitionProps {
  userData: any;
  onNFTReward: (amount: number) => void;
}

const Ignition = ({ userData, onNFTReward }: IgnitionProps) => {
  const [selectedPlan, setSelectedPlan] = useState('');
  const [currentWorkout, setCurrentWorkout] = useState<any>(null);
  const [showVideoUpload, setShowVideoUpload] = useState(false);
  const [uploadedVideo, setUploadedVideo] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [showNFTPopup, setShowNFTPopup] = useState(false);
  const [nftReward, setNftReward] = useState(0);
  const [uploadError, setUploadError] = useState('');
  const [realTimeMetrics, setRealTimeMetrics] = useState({
    heartRate: 0,
    calories: 0,
    reps: 0,
    formScore: 0
  });
  const [aiCoachFeedback, setAiCoachFeedback] = useState('');
  const [selectedExercise, setSelectedExercise] = useState<any>(null);

  // Engagement state: completion combo, workout-complete celebration
  const [combo, setCombo] = useState(0);
  const [workoutComplete, setWorkoutComplete] = useState(false);
  const [burstTrigger, setBurstTrigger] = useState(0);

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

  // Celebrate with brand confetti when the NFT reward popup appears
  useEffect(() => {
    if (showNFTPopup) {
      fireRewardConfetti();
    }
  }, [showNFTPopup]);

  const handleStartWorkout = () => {
    setCurrentWorkout(todayWorkout);
    setAiCoachFeedback("AI Coach activated! I'm analyzing your movement patterns and will provide real-time feedback.");
    setCombo(0);
    setWorkoutComplete(false);
    setSelectedExercise(null);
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
        const rewards = Math.floor(Math.random() * 5) + 1;
        onNFTReward(rewards);
        // Small side-burst for each exercise completed
        fireConfetti({ particleCount: 40, spread: 55, startVelocity: 24, origin: { x: 0.5, y: 0.8 } });
        setCombo((c) => c + 1);
        setAiCoachFeedback(`Excellent form! +${xpGained} XP earned and +${rewards} NFT rewards! Your neural patterns show optimal muscle activation.`);

        // Full-workout celebration: all exercises done
        if (updated.exercises.every((e: any) => e.completed)) {
          setWorkoutComplete(true);
          setBurstTrigger((t) => t + 1);
          fireRewardConfetti();
          setAiCoachFeedback('WORKOUT COMPLETE! Legendary session — every rep earned. Take a well-deserved recovery day, champion.');
        }
      }
    }
  };

  // Parse a reps spec like "6-8" or "12-15" into a tap-counter target
  const parseRepTarget = (reps: string): number => {
    const match = reps.match(/(\d+)\s*-\s*(\d+)/);
    if (match) return parseInt(match[2], 10);
    const single = reps.match(/(\d+)/);
    return single ? parseInt(single[1], 10) : 10;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Legendary': return 'text-elite-gold border-elite-gold/50';
      case 'Expert': return 'text-primary border-primary/50';
      case 'Advanced': return 'text-secondary border-secondary/50';
      case 'Intermediate': return 'text-accent border-accent/50';
      default: return 'text-muted-foreground border-border';
    }
  };

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = ''; // allow re-selecting the same file
    setUploadError('');
    if (file) {
      const allowedTypes = ['video/mp4', 'video/mov', 'video/avi', 'video/quicktime'];
      if (!allowedTypes.includes(file.type)) {
        setUploadError('Please upload a valid video file (MP4, MOV, or AVI)');
        return;
      }
      
      const maxSize = 100 * 1024 * 1024;
      if (file.size > maxSize) {
        setUploadError('File size must be less than 100MB');
        return;
      }
      
      setUploadedVideo(file);
      processVideoUpload();
    }
  };

  const processVideoUpload = async () => {
    setIsUploading(true);
    setUploadProgress(0);
    
    try {
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + Math.random() * 15;
        });
      }, 200);
      
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      clearInterval(progressInterval);
      setUploadProgress(100);
      
      const mockAnalysis = {
        overallScore: 87,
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
      const rewardAmount = Math.floor(Math.random() * 20) + 10;
      setNftReward(rewardAmount);
      setShowNFTPopup(true);
      onNFTReward(rewardAmount);
      setAiCoachFeedback(`Excellent form analysis complete! Overall score: ${mockAnalysis.overallScore}%. You earned ${rewardAmount} NFT rewards!`);
      
    } catch (error) {
      console.error('Upload error:', error);
      setUploadError('Error uploading video. Please try again.');
    } finally {
      setIsUploading(false);
      setTimeout(() => {
        setShowVideoUpload(false);
      }, 2000);
    }
  };

  const resetVideoUpload = () => {
    setUploadedVideo(null);
    setIsUploading(false);
    setUploadProgress(0);
    setAnalysisResults(null);
    setUploadError('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="display-lg text-6xl md:text-7xl text-foreground mb-4">
          Ignition Elite
        </h1>
        <p className="text-xl text-muted-foreground">
          Next-generation AI fitness with quantum optimization & NFT rewards
        </p>
        <div className="flex items-center justify-center space-x-6 mt-6">
          <div className="flex items-center space-x-2">
            <Lightning className="w-5 h-5 text-elite-gold" />
            <span className="text-elite-gold font-semibold">Power Level: {userData.powerLevel}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Crown className="w-5 h-5 text-secondary" />
            <span className="text-secondary font-semibold">{userData.rank}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Globe className="w-5 h-5 text-accent" />
            <span className="text-accent font-semibold">Global Rank #{userData.globalRank}</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* AI Training Plans */}
        <div className="bg-card border border-border p-6">
          <h3 className="text-xl mb-4 text-foreground flex items-center">
            <Brain className="w-5 h-5 mr-2" />
            AI Training Plans
          </h3>
          <Stagger className="space-y-3" stagger={0.06}>
            {availablePlans.map((plan) => (
              <StaggerItem key={plan.id}>
              <button
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`w-full p-4 border-2 transition-colors duration-200 text-left relative ${
                  selectedPlan === plan.id
                    ? 'border-secondary bg-secondary/10'
                    : 'border-border hover:border-secondary/50 hover:bg-secondary/5'
                }`}
              >
                {plan.premium && (
                  <div className="absolute top-2 right-2">
                    <Crown className="w-4 h-4 text-elite-gold" />
                  </div>
                )}
                <div className="font-semibold text-foreground mb-1">{plan.name}</div>
                <div className="text-sm text-muted-foreground mb-2">{plan.description}</div>
                <div className="flex items-center justify-between">
                  <span className={`text-xs px-2 py-1 rounded border ${getDifficultyColor(plan.difficulty)}`}>
                    {plan.difficulty}
                  </span>
                  <span className="text-xs text-secondary">{plan.workouts}/week</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {plan.features.slice(0, 2).map((feature, idx) => (
                    <span key={idx} className="text-xs bg-muted/50 px-2 py-1 rounded text-muted-foreground">
                      {feature}
                    </span>
                  ))}
                </div>
              </button>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Main Workout Area */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border p-8">
            {!currentWorkout ? (
              <div className="text-center py-12">
                <div className="relative mb-8">
                  <Play className="w-20 h-20 text-accent mx-auto" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary flex items-center justify-center">
                    <Zap className="w-4 h-4 text-primary-foreground" />
                  </div>
                </div>
                <h3 className="text-3xl mb-4 text-foreground">Ready for Elite Training?</h3>
                <p className="text-muted-foreground mb-8">AI-powered workout with real-time coaching and biometric analysis</p>
                
                <div className="bg-background border border-border p-6 mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-semibold text-foreground">{todayWorkout.name}</h4>
                    <span className={`px-3 py-1 rounded-full text-sm border ${getDifficultyColor(todayWorkout.difficulty)}`}>
                      {todayWorkout.difficulty}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <Timer className="w-5 h-5 text-accent mx-auto mb-1" />
                      <p className="text-sm text-muted-foreground">{todayWorkout.estimatedTime}</p>
                    </div>
                    <div className="text-center">
                      <Activity className="w-5 h-5 text-primary mx-auto mb-1" />
                      <p className="text-sm text-muted-foreground">{todayWorkout.exercises.length} exercises</p>
                    </div>
                    <div className="text-center">
                      <Brain className="w-5 h-5 text-secondary mx-auto mb-1" />
                      <p className="text-sm text-muted-foreground">{todayWorkout.aiPredictedPerformance}% predicted</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {todayWorkout.targetMuscles.map((muscle, idx) => (
                      <span key={idx} className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm border border-accent/30">
                        {muscle}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-center space-x-4">
                  <MagneticButton
                    onClick={handleStartWorkout}
                    disabled={!selectedPlan}
                    className="px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-wide text-lg transition-colors duration-200 hover:bg-primary-glow shadow-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {selectedPlan ? (
                      <span className="flex items-center space-x-2">
                        <Rocket className="w-5 h-5" />
                        <span>Ignite Elite Training</span>
                      </span>
                    ) : (
                      'Select AI Plan First'
                    )}
                  </MagneticButton>
                  
                  <button
                    onClick={() => setShowVideoUpload(true)}
                    className="px-8 py-4 bg-secondary text-primary-foreground font-bold uppercase tracking-wide text-lg transition-colors duration-200 hover:bg-secondary-glow"
                  >
                    <span className="flex items-center space-x-2">
                      <Video className="w-5 h-5" />
                      <span>AI Form Analysis</span>
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-semibold text-accent mb-2">{currentWorkout.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <span className="flex items-center space-x-1">
                        <Heart className="w-4 h-4 text-destructive" />
                        <span>{realTimeMetrics.heartRate} BPM</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Flame className="w-4 h-4 text-primary" />
                        <span>{realTimeMetrics.calories} cal</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Target className="w-4 h-4 text-secondary" />
                        <span>Form: {realTimeMetrics.formScore}%</span>
                      </span>
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setShowVideoUpload(true)}
                      className="px-4 py-2 bg-secondary/20 border border-secondary/50 rounded-lg hover:bg-secondary/30 transition-colors flex items-center space-x-2"
                    >
                      <Video className="w-4 h-4" />
                      <span>AI Analysis</span>
                    </button>
                    <button
                      onClick={() => setCurrentWorkout(null)}
                      className="px-4 py-2 bg-primary/20 border border-primary/50 rounded-lg hover:bg-primary/30 transition-colors flex items-center space-x-2"
                    >
                      <Trophy className="w-4 h-4" />
                      <span>Complete</span>
                    </button>
                  </div>
                </div>

                {aiCoachFeedback && (
                  <div className="mb-6 p-4 bg-accent/10 border-2 border-accent/40">
                    <div className="flex items-start space-x-3">
                      <Brain className="w-6 h-6 text-accent mt-1" />
                      <div>
                        <h4 className="font-semibold text-accent mb-1">AI Coach</h4>
                        <p className="text-foreground">{aiCoachFeedback}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Combo meter while training */}
                <div className="mb-6 flex items-center justify-between">
                  <ComboCounter combo={combo} eliteThreshold={4} />
                  <span className="text-sm text-muted-foreground uppercase tracking-wide">
                    {currentWorkout.exercises.filter((e: any) => e.completed).length}/{currentWorkout.exercises.length} complete
                  </span>
                </div>

                <Stagger className="space-y-4" stagger={0.07}>
                  {currentWorkout.exercises.map((exercise: any, index: number) => (
                    <StaggerItem key={index}>
                    <div
                      key={index}
                      className={`p-6 border-2 transition-colors duration-200 cursor-pointer ${
                        exercise.completed
                          ? 'border-primary bg-primary/10'
                          : selectedExercise === index
                          ? 'border-accent bg-accent/10'
                          : 'border-border hover:border-accent/50 hover:bg-accent/5'
                      }`}
                      onClick={() => setSelectedExercise(selectedExercise === index ? null : index)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-3">
                            <h4 className="text-lg font-semibold text-foreground">{exercise.name}</h4>
                            {exercise.completed && <Trophy className="w-5 h-5 text-elite-gold" />}
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div className="flex items-center space-x-2">
                              <Target className="w-4 h-4 text-accent" />
                              <span className="text-muted-foreground">{exercise.sets} sets • {exercise.reps} reps</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Sword className="w-4 h-4 text-primary" />
                              <span className="text-muted-foreground">{exercise.weight}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Activity className="w-4 h-4 text-secondary" />
                              <span className="text-muted-foreground">RPE: {exercise.predictedRPE}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Timer className="w-4 h-4 text-accent" />
                              <span className="text-muted-foreground">{exercise.restTime}s rest</span>
                            </div>
                          </div>
                          {selectedExercise === index && (
                            <div
                              className="mt-4 p-4 bg-muted/30 rounded-lg"
                              // Keep the panel open: the card's own onClick collapses
                              // the expanded area, which would unmount the rest
                              // timer and rep counter on every tap.
                              onClick={(e) => e.stopPropagation()}
                            >
                              <div className="flex items-start space-x-2 mb-4">
                                <Brain className="w-4 h-4 text-accent mt-1" />
                                <p className="text-sm text-foreground">{exercise.aiTips}</p>
                              </div>
                              <div className="grid md:grid-cols-2 gap-6 items-start">
                                {/* Rest timer between sets (anime.js countdown) */}
                                <div>
                                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Set Rest Timer</div>
                                  <RestTimer seconds={exercise.restTime} autoStart />
                                </div>
                                {/* Tap-to-count reps — engagement rep counter */}
                                <div>
                                  <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">Rep Counter</div>
                                  <TapCounter target={parseRepTarget(exercise.reps)} label="TAP A REP" />
                                </div>
                              </div>
                              {exercise.formScore > 0 && (
                                <div className="mt-4">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-sm text-muted-foreground">Form Score</span>
                                    <span className="text-sm font-semibold text-primary">{exercise.formScore}%</span>
                                  </div>
                                  <div className="w-full bg-muted rounded-full h-2">
                                    <div 
                                      className="bg-primary h-2 transition-all duration-500"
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
                          className={`w-12 h-12 rounded-full border-2 transition-colors duration-200 flex items-center justify-center ${
                            exercise.completed
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-muted hover:border-accent text-muted hover:text-accent hover:bg-accent/10'
                          }`}
                        >
                          {exercise.completed ? <Trophy className="w-6 h-6" /> : <Play className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    </StaggerItem>
                  ))}
                </Stagger>

                <div className="mt-8 p-6 bg-background border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-semibold text-foreground">Elite Progress</span>
                    <span className="text-muted-foreground">
                      {currentWorkout.exercises.filter((e: any) => e.completed).length}/{currentWorkout.exercises.length} completed
                    </span>
                  </div>
                  <div className="w-full bg-muted h-4 overflow-hidden">
                    <div 
                      className="bg-primary h-4 transition-all duration-500"
                      style={{ 
                        width: `${(currentWorkout.exercises.filter((e: any) => e.completed).length / currentWorkout.exercises.length) * 100}%` 
                      }}
                    ></div>
                  </div>
                  {/* Workout-complete celebration overlay */}
                  {workoutComplete && (
                    <div className="relative mt-6 p-6 bg-elite-gold/10 border-2 border-elite-gold text-center overflow-hidden">
                      <LevelUpBurst trigger={burstTrigger} color="#FBBF24" className="inset-0" />
                      <TrophyDraw size={120} color="#FBBF24" className="mx-auto mb-2" />
                      <h4 className="display-lg text-3xl text-elite-gold">Workout Complete</h4>
                      <p className="text-sm text-muted-foreground mt-1">Elite session logged. Your streak grows.</p>
                    </div>
                  )}
                  <div className="mt-4 grid grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-accent">{realTimeMetrics.calories}</div>
                      <div className="text-xs text-muted-foreground">Calories</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-destructive">{realTimeMetrics.heartRate}</div>
                      <div className="text-xs text-muted-foreground">Avg HR</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-primary">{realTimeMetrics.formScore}%</div>
                      <div className="text-xs text-muted-foreground">Form</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-secondary">
                        {Math.floor((currentWorkout.exercises.filter((e: any) => e.completed).length / currentWorkout.exercises.length) * 100)}%
                      </div>
                      <div className="text-xs text-muted-foreground">Complete</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Video Upload Modal */}
      {showVideoUpload && (
        <div className="fixed inset-0 bg-background/90 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border p-8 max-w-lg w-full shadow-elite">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl text-foreground flex items-center">
                <Camera className="w-6 h-6 mr-2 text-secondary" />
                AI Form Analysis
              </h3>
              <button
                onClick={() => setShowVideoUpload(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {uploadError && (
              <div className="p-3 mb-4 rounded-lg bg-destructive/10 border border-destructive/40 text-destructive text-sm">
                {uploadError}
              </div>
            )}

            {!uploadedVideo && !isUploading ? (
              <>
                <p className="text-muted-foreground mb-6">Upload your workout video for advanced AI form analysis and earn NFT rewards!</p>
                
                <label className="block">
                  <input
                    type="file"
                    accept="video/mp4,video/mov,video/avi,video/quicktime"
                    onChange={handleVideoUpload}
                    className="hidden"
                  />
                  <div className="border-2 border-dashed border-secondary/50 rounded-xl p-8 text-center mb-6 hover:border-secondary/70 transition-colors cursor-pointer">
                    <Upload className="w-12 h-12 text-secondary mx-auto mb-4" />
                    <p className="text-muted-foreground mb-2">Drop your video here or click to browse</p>
                    <p className="text-sm text-muted-foreground">Max 100MB • MP4, MOV, AVI • AI will analyze in real-time</p>
                  </div>
                </label>
              </>
            ) : (
              <div className="mb-6">
                {uploadedVideo && (
                  <div className="mb-4 p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-3 mb-2">
                      <Video className="w-5 h-5 text-secondary" />
                      <span className="text-foreground font-medium">{uploadedVideo.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Size: {(uploadedVideo.size / (1024 * 1024)).toFixed(2)} MB
                    </div>
                  </div>
                )}
                
                {isUploading && (
                  <div className="mb-4 p-4 bg-background border border-border">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-foreground font-semibold">
                        {uploadProgress < 100 ? 'Uploading & Analyzing...' : 'Analysis Complete!'}
                      </span>
                      <span className="text-secondary font-semibold tabular-nums">{Math.round(uploadProgress)}%</span>
                    </div>
                    <div className="w-full bg-muted h-3 overflow-hidden mb-4">
                      <div 
                        className="bg-secondary h-3 transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                    {uploadProgress < 100 && (
                      <>
                        <BarbellLoader label="Analyzing form" width={200} compact className="mb-3" />
                        <p className="text-sm text-muted-foreground text-center">AI is analyzing your form and movement patterns...</p>
                      </>
                    )}
                  </div>
                )}
                
                {analysisResults && (
                  <div className="bg-primary/10 border-2 border-primary/40 p-4 mb-4">
                    <h4 className="font-semibold text-primary mb-3 flex items-center">
                      <Trophy className="w-5 h-5 mr-2" />
                      Analysis Results
                    </h4>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{analysisResults.overallScore}%</div>
                        <div className="text-xs text-muted-foreground">Overall Score</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-accent">{analysisResults.reps_counted}</div>
                        <div className="text-xs text-muted-foreground">Reps Detected</div>
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground mb-2">
                      <strong>Exercise:</strong> {analysisResults.detectedExercise}
                    </div>
                    <div className="text-sm text-muted-foreground mb-3">
                      <strong>Estimated Weight:</strong> {analysisResults.estimated_weight}
                    </div>
                    {analysisResults.nft_eligible && (
                      <div className="bg-elite-gold/10 border-2 border-elite-gold/40 p-3">
                        <div className="flex items-center space-x-2">
                          <Gem className="w-5 h-5 text-elite-gold" />
                          <span className="text-elite-gold font-semibold">NFT Reward Unlocked!</span>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">{analysisResults.nft_reward}</div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="bg-muted/30 rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-foreground mb-2">AI Analysis Features:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Real-time form correction</li>
                <li>• Biomechanical analysis</li>
                <li>• Performance optimization</li>
                <li>• NFT reward eligibility</li>
              </ul>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => setShowVideoUpload(false)}
                className="flex-1 px-4 py-3 border border-border rounded-lg hover:bg-muted/50 transition-colors"
              >
                {analysisResults ? 'Close' : 'Cancel'}
              </button>
              {!analysisResults && !isUploading && (
                <button 
                  onClick={resetVideoUpload}
                  className="flex-1 px-4 py-3 bg-secondary text-primary-foreground font-semibold transition-colors duration-200 hover:bg-secondary-glow"
                >
                  Upload Another
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* NFT Reward Popup */}
      {showNFTPopup && (
        <div className="fixed inset-0 bg-background/90 flex items-center justify-center z-50 p-4">
          <div className="bg-card border-2 border-elite-gold p-8 max-w-md w-full shadow-elite text-center relative overflow-hidden">
            <div className="mb-6">
              <TrophyDraw size={110} color="#FBBF24" className="mx-auto mb-3" />
              <div className="w-20 h-20 bg-elite-gold flex items-center justify-center mx-auto mb-4">
                <Gem className="w-10 h-10 text-primary-foreground" />
              </div>
              <h3 className="text-2xl text-elite-gold mb-2">NFT Reward Earned!</h3>
              <p className="text-lg text-muted-foreground">
                You've earned <span className="text-elite-gold font-bold">{nftReward} NFT rewards</span> for your excellent form!
              </p>
            </div>
            
            <div className="bg-elite-gold/10 border-2 border-elite-gold/30 p-4 mb-6">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-foreground font-semibold">Perfect Form Warrior</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Your dedication to proper form has been recognized!
              </p>
            </div>

            <button
              onClick={() => setShowNFTPopup(false)}
              className="w-full px-6 py-3 bg-primary text-primary-foreground font-bold uppercase tracking-wide transition-colors duration-200 hover:bg-primary-glow shadow-primary"
            >
              Awesome!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Ignition;