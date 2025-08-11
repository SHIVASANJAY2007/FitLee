import React, { useState } from 'react';
import { Target, Dumbbell, Home, Calendar, ChefHat, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const ManualPlan = ({ isLoggedIn }: { isLoggedIn: boolean }) => {
  const [formData, setFormData] = useState({
    goal: '',
    equipment: '',
    experience: '',
    workoutDays: '',
    dietPreference: '',
    restrictions: ''
  });
  const [generatedPlan, setGeneratedPlan] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generatePlan = () => {
    if (!isLoggedIn) {
      alert('Please log in to generate a plan!');
      return;
    }

    setIsGenerating(true);
    
    setTimeout(() => {
      const workoutPlan = generateWorkoutPlan(formData);
      const dietPlan = generateDietPlan(formData);
      
      setGeneratedPlan({
        workout: workoutPlan,
        diet: dietPlan
      });
      setIsGenerating(false);
    }, 2000);
  };

  const generateWorkoutPlan = (data: any) => {
    const plans = {
      bulking: {
        gym: {
          beginner: [
            { day: 'Monday', focus: 'Chest & Triceps', exercises: ['Bench Press 3x8-10', 'Incline Dumbbell Press 3x10-12', 'Tricep Dips 3x12-15', 'Close-Grip Bench Press 3x10-12'] },
            { day: 'Tuesday', focus: 'Back & Biceps', exercises: ['Deadlifts 3x6-8', 'Pull-ups 3x8-12', 'Barbell Rows 3x10-12', 'Bicep Curls 3x12-15'] },
            { day: 'Wednesday', focus: 'Rest', exercises: ['Active recovery - light walking or stretching'] },
            { day: 'Thursday', focus: 'Legs', exercises: ['Squats 3x8-10', 'Romanian Deadlifts 3x10-12', 'Leg Press 3x12-15', 'Calf Raises 3x15-20'] },
            { day: 'Friday', focus: 'Shoulders & Core', exercises: ['Overhead Press 3x8-10', 'Lateral Raises 3x12-15', 'Rear Delt Flyes 3x12-15', 'Plank 3x30-60s'] }
          ],
          intermediate: [
            { day: 'Monday', focus: 'Push (Chest, Shoulders, Triceps)', exercises: ['Bench Press 4x6-8', 'Overhead Press 4x8-10', 'Incline Dumbbell Press 3x10-12', 'Lateral Raises 3x12-15', 'Tricep Dips 3x12-15'] },
            { day: 'Tuesday', focus: 'Pull (Back, Biceps)', exercises: ['Deadlifts 4x5-6', 'Pull-ups 4x8-12', 'Barbell Rows 4x8-10', 'Face Pulls 3x12-15', 'Barbell Curls 3x10-12'] },
            { day: 'Wednesday', focus: 'Legs', exercises: ['Squats 4x6-8', 'Romanian Deadlifts 4x8-10', 'Bulgarian Split Squats 3x10-12', 'Leg Curls 3x12-15', 'Calf Raises 4x15-20'] },
            { day: 'Thursday', focus: 'Push (Volume)', exercises: ['Incline Barbell Press 4x8-10', 'Dumbbell Shoulder Press 3x10-12', 'Dips 3x12-15', 'Cable Lateral Raises 3x12-15', 'Close-Grip Bench Press 3x10-12'] },
            { day: 'Friday', focus: 'Pull (Volume)', exercises: ['T-Bar Rows 4x8-10', 'Lat Pulldowns 4x10-12', 'Cable Rows 3x12-15', 'Hammer Curls 3x12-15', 'Shrugs 3x12-15'] }
          ]
        },
        home: {
          beginner: [
            { day: 'Monday', focus: 'Upper Body', exercises: ['Push-ups 3x8-12', 'Pike Push-ups 3x6-10', 'Tricep Dips (chair) 3x8-12', 'Plank to Push-up 3x6-8'] },
            { day: 'Tuesday', focus: 'Lower Body', exercises: ['Bodyweight Squats 3x15-20', 'Lunges 3x10-12 each leg', 'Single-leg Glute Bridges 3x12-15', 'Calf Raises 3x15-20'] },
            { day: 'Wednesday', focus: 'Rest', exercises: ['Light stretching or yoga'] },
            { day: 'Thursday', focus: 'Full Body Circuit', exercises: ['Burpees 3x5-8', 'Mountain Climbers 3x20', 'Jump Squats 3x10-15', 'Push-ups 3x8-12'] },
            { day: 'Friday', focus: 'Core & Flexibility', exercises: ['Plank 3x30-60s', 'Russian Twists 3x20', 'Leg Raises 3x10-15', 'Stretching routine 15-20 minutes'] }
          ]
        }
      },
      cutting: {
        gym: {
          beginner: [
            { day: 'Monday', focus: 'Upper Body + HIIT', exercises: ['Push-ups 3x12-15', 'Lat Pulldowns 3x12-15', 'Shoulder Press 3x12-15', '15 min HIIT cardio'] },
            { day: 'Tuesday', focus: 'Lower Body + Cardio', exercises: ['Goblet Squats 3x15', 'Leg Press 3x15', 'Leg Curls 3x15', '20 min steady cardio'] },
            { day: 'Wednesday', focus: 'Active Recovery', exercises: ['30 min brisk walk', 'Full body stretching'] },
            { day: 'Thursday', focus: 'Circuit Training', exercises: ['Full body circuit: 8 exercises, 45s work, 15s rest, 3 rounds'] },
            { day: 'Friday', focus: 'Core + Cardio', exercises: ['Core circuit 20 min', '25 min moderate cardio'] }
          ]
        }
      }
    };

    const goal = data.goal as keyof typeof plans;
    const equipment = data.equipment as keyof typeof plans[typeof goal];
    const experience = data.experience as keyof typeof plans[typeof goal][typeof equipment];

    return plans[goal]?.[equipment]?.[experience] || plans.bulking.gym.beginner;
  };

  const generateDietPlan = (data: any) => {
    const basePlans = {
      bulking: {
        calories: '2800-3200',
        protein: '150-180g',
        carbs: '350-400g',
        fats: '100-120g',
        meals: [
          { name: 'Breakfast', foods: ['Oatmeal with banana and protein powder', 'Greek yogurt with berries', 'Whole grain toast'] },
          { name: 'Lunch', foods: ['Grilled chicken breast', 'Brown rice', 'Mixed vegetables', 'Avocado'] },
          { name: 'Pre-Workout', foods: ['Banana', 'Almonds'] },
          { name: 'Post-Workout', foods: ['Protein shake', 'Sweet potato'] },
          { name: 'Dinner', foods: ['Salmon fillet', 'Quinoa', 'Steamed broccoli', 'Olive oil'] },
          { name: 'Evening Snack', foods: ['Cottage cheese', 'Nuts'] }
        ]
      },
      cutting: {
        calories: '1800-2200',
        protein: '140-160g',
        carbs: '150-200g',
        fats: '60-80g',
        meals: [
          { name: 'Breakfast', foods: ['Egg whites with spinach', 'Berries', 'Green tea'] },
          { name: 'Lunch', foods: ['Lean turkey', 'Large salad', 'Olive oil dressing'] },
          { name: 'Pre-Workout', foods: ['Apple', 'Black coffee'] },
          { name: 'Post-Workout', foods: ['Protein shake', 'Small banana'] },
          { name: 'Dinner', foods: ['White fish', 'Asparagus', 'Small portion sweet potato'] },
          { name: 'Evening Snack', foods: ['Greek yogurt (plain)'] }
        ]
      }
    };

    return basePlans[data.goal as keyof typeof basePlans] || basePlans.bulking;
  };

  const downloadPDF = async () => {
    if (!generatedPlan) return;
    
    setIsDownloading(true);
    
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      let yPosition = 20;
      
      // Title
      pdf.setFontSize(24);
      pdf.setTextColor(0, 150, 200);
      pdf.text('FIT-LEE Personal Training Plan', pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 15;
      
      // User info
      pdf.setFontSize(12);
      pdf.setTextColor(100, 100, 100);
      pdf.text(`Generated on: ${new Date().toLocaleDateString()}`, pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 10;
      pdf.text(`Goal: ${formData.goal.charAt(0).toUpperCase() + formData.goal.slice(1)}`, pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 10;
      pdf.text(`Equipment: ${formData.equipment.charAt(0).toUpperCase() + formData.equipment.slice(1)}`, pageWidth / 2, yPosition, { align: 'center' });
      yPosition += 20;
      
      // Workout Plan Section
      pdf.setFontSize(18);
      pdf.setTextColor(0, 0, 0);
      pdf.text('Workout Plan', 20, yPosition);
      yPosition += 10;
      
      generatedPlan.workout.forEach((day: any, index: number) => {
        if (yPosition > pageHeight - 40) {
          pdf.addPage();
          yPosition = 20;
        }
        
        pdf.setFontSize(14);
        pdf.setTextColor(0, 100, 200);
        pdf.text(`${day.day} - ${day.focus}`, 20, yPosition);
        yPosition += 8;
        
        pdf.setFontSize(10);
        pdf.setTextColor(0, 0, 0);
        day.exercises.forEach((exercise: string) => {
          if (yPosition > pageHeight - 20) {
            pdf.addPage();
            yPosition = 20;
          }
          pdf.text(`• ${exercise}`, 25, yPosition);
          yPosition += 5;
        });
        yPosition += 5;
      });
      
      // Nutrition Plan Section
      if (yPosition > pageHeight - 60) {
        pdf.addPage();
        yPosition = 20;
      }
      
      pdf.setFontSize(18);
      pdf.setTextColor(0, 0, 0);
      pdf.text('Nutrition Plan', 20, yPosition);
      yPosition += 15;
      
      // Daily Targets
      pdf.setFontSize(14);
      pdf.setTextColor(0, 100, 200);
      pdf.text('Daily Targets', 20, yPosition);
      yPosition += 8;
      
      pdf.setFontSize(10);
      pdf.setTextColor(0, 0, 0);
      pdf.text(`Calories: ${generatedPlan.diet.calories}`, 25, yPosition);
      yPosition += 5;
      pdf.text(`Protein: ${generatedPlan.diet.protein}`, 25, yPosition);
      yPosition += 5;
      pdf.text(`Carbs: ${generatedPlan.diet.carbs}`, 25, yPosition);
      yPosition += 5;
      pdf.text(`Fats: ${generatedPlan.diet.fats}`, 25, yPosition);
      yPosition += 5;
      pdf.text(`Water: 3-4 Liters`, 25, yPosition);
      yPosition += 10;
      
      // Meals
      pdf.setFontSize(14);
      pdf.setTextColor(0, 100, 200);
      pdf.text('Meal Plan', 20, yPosition);
      yPosition += 8;
      
      generatedPlan.diet.meals.forEach((meal: any) => {
        if (yPosition > pageHeight - 30) {
          pdf.addPage();
          yPosition = 20;
        }
        
        pdf.setFontSize(12);
        pdf.setTextColor(0, 0, 0);
        pdf.text(meal.name, 25, yPosition);
        yPosition += 6;
        
        pdf.setFontSize(10);
        meal.foods.forEach((food: string) => {
          if (yPosition > pageHeight - 15) {
            pdf.addPage();
            yPosition = 20;
          }
          pdf.text(`• ${food}`, 30, yPosition);
          yPosition += 4;
        });
        yPosition += 3;
      });
      
      // Guidelines
      if (yPosition > pageHeight - 40) {
        pdf.addPage();
        yPosition = 20;
      }
      
      pdf.setFontSize(18);
      pdf.setTextColor(0, 0, 0);
      pdf.text('Workout Guidelines', 20, yPosition);
      yPosition += 10;
      
      const guidelines = [
        'Warm up for 5-10 minutes before each workout',
        'Rest 60-90 seconds between sets for muscle building',
        'Rest 30-45 seconds between sets for fat loss',
        'Focus on proper form over heavy weight',
        'Cool down with 5-10 minutes of stretching',
        'Track your workouts to monitor progress'
      ];
      
      pdf.setFontSize(10);
      guidelines.forEach((guideline) => {
        if (yPosition > pageHeight - 15) {
          pdf.addPage();
          yPosition = 20;
        }
        pdf.text(`• ${guideline}`, 25, yPosition);
        yPosition += 5;
      });
      
      // Footer
      pdf.setFontSize(8);
      pdf.setTextColor(150, 150, 150);
      pdf.text('Generated by FIT-LEE AI - Your Personal Fitness Coach', pageWidth / 2, pageHeight - 10, { align: 'center' });
      
      // Save the PDF
      const fileName = `FIT-LEE-${formData.goal}-Plan-${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Manual Plan Generator
            </span>
          </h1>
          <p className="text-xl text-gray-400">
            AI-powered personalized workout and nutrition plans
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-gray-800/30 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8">
            <h2 className="text-2xl font-semibold mb-6 text-cyan-400">Plan Configuration</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">Fitness Goal</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'bulking', label: 'Muscle Building', icon: Dumbbell },
                    { value: 'cutting', label: 'Fat Loss', icon: Target }
                  ].map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={option.value}
                        onClick={() => handleInputChange('goal', option.value)}
                        className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                          formData.goal === option.value
                            ? 'border-cyan-400 bg-cyan-500/10'
                            : 'border-gray-600 hover:border-cyan-500/50'
                        }`}
                      >
                        <Icon className="w-6 h-6 mx-auto mb-2 text-cyan-400" />
                        <span className="text-sm text-gray-300">{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">Available Equipment</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'gym', label: 'Full Gym', icon: Dumbbell },
                    { value: 'home', label: 'Home/Minimal', icon: Home }
                  ].map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={option.value}
                        onClick={() => handleInputChange('equipment', option.value)}
                        className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                          formData.equipment === option.value
                            ? 'border-purple-400 bg-purple-500/10'
                            : 'border-gray-600 hover:border-purple-500/50'
                        }`}
                      >
                        <Icon className="w-6 h-6 mx-auto mb-2 text-purple-400" />
                        <span className="text-sm text-gray-300">{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">Experience Level</label>
                <select
                  value={formData.experience}
                  onChange={(e) => handleInputChange('experience', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-cyan-400"
                >
                  <option value="">Select Experience</option>
                  <option value="beginner">Beginner (0-1 year)</option>
                  <option value="intermediate">Intermediate (1-3 years)</option>
                  <option value="advanced">Advanced (3+ years)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">Workout Days per Week</label>
                <select
                  value={formData.workoutDays}
                  onChange={(e) => handleInputChange('workoutDays', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-cyan-400"
                >
                  <option value="">Select Days</option>
                  <option value="3">3 Days</option>
                  <option value="4">4 Days</option>
                  <option value="5">5 Days</option>
                  <option value="6">6 Days</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">Diet Preference</label>
                <select
                  value={formData.dietPreference}
                  onChange={(e) => handleInputChange('dietPreference', e.target.value)}
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-cyan-400"
                >
                  <option value="">Select Preference</option>
                  <option value="omnivore">Omnivore</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="vegan">Vegan</option>
                  <option value="keto">Ketogenic</option>
                </select>
              </div>

              <button
                onClick={generatePlan}
                disabled={!isLoggedIn || isGenerating || !formData.goal || !formData.equipment || !formData.experience}
                className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-lg font-semibold transition-all duration-300 hover:from-cyan-400 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/25"
              >
                {isGenerating ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Generating Plan...</span>
                  </div>
                ) : (
                  'Generate Plan'
                )}
              </button>
            </div>
          </div>

          <div className="bg-gray-800/30 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
            <h2 className="text-2xl font-semibold mb-6 text-purple-400">Your Personalized Plan</h2>
            
            {!generatedPlan ? (
              <div className="text-center py-12">
                <Calendar className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">Fill out the form and generate your personalized plan</p>
              </div>
            ) : (
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-cyan-400 flex items-center">
                    <Dumbbell className="w-5 h-5 mr-2" />
                    Workout Plan
                  </h3>
                  <div className="space-y-4">
                    {generatedPlan.workout.map((day: any, index: number) => (
                      <div key={index} className="bg-gray-700/30 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-200 mb-2">{day.day} - {day.focus}</h4>
                        <ul className="space-y-1">
                          {day.exercises.map((exercise: string, exerciseIndex: number) => (
                            <li key={exerciseIndex} className="text-sm text-gray-300">• {exercise}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4 text-purple-400 flex items-center">
                    <ChefHat className="w-5 h-5 mr-2" />
                    Nutrition Plan
                  </h3>
                  
                  <div className="bg-gray-700/30 rounded-lg p-4 mb-4">
                    <h4 className="font-semibold text-gray-200 mb-2">Daily Targets</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-400">Calories:</span>
                        <span className="text-gray-200 ml-2">{generatedPlan.diet.calories}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Protein:</span>
                        <span className="text-gray-200 ml-2">{generatedPlan.diet.protein}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Carbs:</span>
                        <span className="text-gray-200 ml-2">{generatedPlan.diet.carbs}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Fats:</span>
                        <span className="text-gray-200 ml-2">{generatedPlan.diet.fats}</span>
                      </div>
                      <div>
                        <span className="text-gray-400">Water:</span>
                        <span className="text-gray-200 ml-2">3-4 Liters</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {generatedPlan.diet.meals.map((meal: any, index: number) => (
                      <div key={index} className="bg-gray-700/30 rounded-lg p-3">
                        <h5 className="font-semibold text-gray-200 mb-1">{meal.name}</h5>
                        <ul className="space-y-1">
                          {meal.foods.map((food: string, foodIndex: number) => (
                            <li key={foodIndex} className="text-sm text-gray-300">• {food}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-4 text-green-400 flex items-center">
                    <Target className="w-5 h-5 mr-2" />
                    Instruction Plan
                  </h3>
                  
                  <div className="bg-gray-700/30 rounded-lg p-4 space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-200 mb-2">Workout Guidelines</h4>
                      <ul className="space-y-2 text-sm text-gray-300">
                        <li>• Warm up for 5-10 minutes before each workout</li>
                        <li>• Rest 60-90 seconds between sets for muscle building</li>
                        <li>• Rest 30-45 seconds between sets for fat loss</li>
                        <li>• Focus on proper form over heavy weight</li>
                        <li>• Cool down with 5-10 minutes of stretching</li>
                        <li>• Track your workouts to monitor progress</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={downloadPDF}
                  disabled={isDownloading}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg font-semibold transition-all duration-300 hover:from-purple-400 hover:to-pink-500 shadow-lg shadow-purple-500/25 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDownloading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Generating PDF...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                      <span>Download Plan (PDF)</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {!isLoggedIn && (
          <div className="mt-8 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-center">
            <p className="text-yellow-400">Please log in to generate and save your personalized plans!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManualPlan;