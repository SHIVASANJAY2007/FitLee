import React, { useState } from 'react';
import { Target, Dumbbell, Home, Calendar, ChefHat, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import { TextReveal } from './ui/TextReveal';
import { BlurFade } from './ui/BlurFade';
import { Stagger, StaggerItem } from './ui/Stagger';
import { BarbellLoader } from './ui/BarbellLoader';
import { Skeleton } from './ui/Skeleton';


const exerciseGifs: Record<string, string> = {
  'Bench Press': 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bench-Press.gif',
  'Incline Dumbbell Press': 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Incline-Dumbbell-Press.gif',
  'Tricep Dips': 'https://fitnessprogramer.com/wp-content/uploads/2021/04/Triceps-dips-on-floors.gif',
  'Close-Grip Bench Press': 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Close-Grip-Bench-Press.gif',
  'Deadlifts': 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Deadlift.gif',
  'Pull-ups': 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Pull-up.gif',
  'Barbell Rows': 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Barbell-Bent-Over-Row.gif',
  'Bicep Curls': 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Curl.gif',
  'Squats': 'https://fitnessprogramer.com/wp-content/uploads/2022/02/Squat-Tuck-Jump.gif',
  'Romanian Deadlifts': 'https://gymvisual.com/img/p/2/8/5/3/2/28532.gif',
  'Leg Press': 'https://fitnessprogramer.com/wp-content/uploads/2015/11/Leg-Press.gif',
  'Calf Raises': 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Calf-Raise.gif',
  'Overhead Press': 'https://fitnessprogramer.com/wp-content/uploads/2021/07/Barbell-Standing-Military-Press.gif',
  'Lateral Raises': 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Dumbbell-Lateral-Raise.gif',
  'Rear Delt Flyes': 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Rear-Delt-Machine-Flys.gif',
  'Plank': 'https://fitnessprogramer.com/wp-content/uploads/2021/02/plank.gif',
  'Push-ups': 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Diamond-Push-up.gif',
  'Pike Push-ups': 'https://fitnessprogramer.com/wp-content/uploads/2021/06/Pike-Push-up.gif',
  'Plank to Push-up': 'https://www.inspireusafoundation.org/file/2022/11/body-saw-plank.gif',
  'Bodyweight Squats': 'https://www.inspireusafoundation.org/file/2021/06/bodyweight-squat-2.gif',
  'Lunges': 'https://fitnessprogramer.com/wp-content/uploads/2023/07/bodyweight-lunges.gif',
  'Single-leg Glute Bridges': 'https://gymvisual.com/img/p/2/0/3/2/1/20321.gif',
  'Burpees': 'https://www.inspireusafoundation.org/file/2022/01/burpee-movement.gif',
  'Mountain Climbers': 'https://gymvisual.com/img/p/1/0/6/4/0/10640.gif',
  'Jump Squats': 'https://fitnessprogramer.com/wp-content/uploads/2022/02/Squat-Tuck-Jump.gif',
  'Russian Twists': 'https://fitnessprogramer.com/wp-content/uploads/2021/02/Russian-Twist.gif',
  'Leg Raises': 'https://www.inspireusafoundation.org/file/2021/10/supine-leg-raises.gif',
};


// NOTE: order matters — more specific names must be checked before the
// generic ones they contain (e.g. 'Romanian Deadlifts' before 'Deadlifts').
const getBaseExerciseName = (exerciseString: string): string => {
  if (exerciseString.includes('Incline Dumbbell Press')) return 'Incline Dumbbell Press';
  if (exerciseString.includes('Close-Grip Bench Press')) return 'Close-Grip Bench Press';
  if (exerciseString.includes('Bench Press')) return 'Bench Press';
  if (exerciseString.includes('Tricep Dips')) return 'Tricep Dips';
  if (exerciseString.includes('Romanian Deadlifts')) return 'Romanian Deadlifts';
  if (exerciseString.includes('Deadlifts')) return 'Deadlifts';
  if (exerciseString.includes('Pull-ups')) return 'Pull-ups';
  if (exerciseString.includes('Barbell Rows')) return 'Barbell Rows';
  if (exerciseString.includes('Bicep Curls')) return 'Bicep Curls';
  if (exerciseString.includes('Bodyweight Squats')) return 'Bodyweight Squats';
  if (exerciseString.includes('Jump Squats')) return 'Jump Squats';
  if (exerciseString.includes('Squats')) return 'Squats';
  if (exerciseString.includes('Leg Press')) return 'Leg Press';
  if (exerciseString.includes('Calf Raises')) return 'Calf Raises';
  if (exerciseString.includes('Overhead Press')) return 'Overhead Press';
  if (exerciseString.includes('Lateral Raises')) return 'Lateral Raises';
  if (exerciseString.includes('Rear Delt Flyes')) return 'Rear Delt Flyes';
  if (exerciseString.includes('Plank to Push-up')) return 'Plank to Push-up';
  if (exerciseString.includes('Pike Push-ups')) return 'Pike Push-ups';
  if (exerciseString.includes('Push-ups')) return 'Push-ups';
  if (exerciseString.includes('Plank')) return 'Plank';
  if (exerciseString.includes('Lunges')) return 'Lunges';
  if (exerciseString.includes('Single-leg Glute Bridges')) return 'Single-leg Glute Bridges';
  if (exerciseString.includes('Burpees')) return 'Burpees';
  if (exerciseString.includes('Mountain Climbers')) return 'Mountain Climbers';
  if (exerciseString.includes('Russian Twists')) return 'Russian Twists';
  if (exerciseString.includes('Leg Raises')) return 'Leg Raises';
  return '';
};

interface Exercise {
  name: string;
  gifUrl: string;
}

interface WorkoutDay {
  day: string;
  focus: string;
  exercises: Exercise[];
}

interface FormData {
  goal: string;
  equipment: string;
  experience: string;
  workoutDays: string;
  dietPreference: string;
  restrictions: string;
}

const ManualPlan = ({ isLoggedIn }: { isLoggedIn: boolean }) => {
  const [formData, setFormData] = useState<FormData>({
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
    if (!isLoggedIn) return;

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

  const generateWorkoutPlan = (data: FormData): WorkoutDay[] => {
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
    const numDays = parseInt(data.workoutDays, 10);
    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    // Choose the best available plan while preserving the user's goal and
    // equipment: unknown experience level falls back to intermediate, then
    // beginner; unknown equipment/combination falls back within the same goal.
    const byGoal = plans[goal] || plans.bulking;
    const byEquipment = byGoal[equipment] || byGoal.gym || plans.bulking.gym;
    const fullPlan = byEquipment[experience] || byEquipment.intermediate || byEquipment.beginner;

    const slicedPlan: WorkoutDay[] = [];
    for (let i = 0; i < numDays; i++) {
      const dayData = fullPlan[i % fullPlan.length];
      const exercisesWithGifs = dayData.exercises.map(exerciseString => {
        const baseName = getBaseExerciseName(exerciseString);
        return {
          name: exerciseString,
          gifUrl: exerciseGifs[baseName] || ''
        };
      });
      slicedPlan.push({
        ...dayData,
        day: daysOfWeek[i],
        exercises: exercisesWithGifs,
      });
    }

    return slicedPlan;
  };

  const generateDietPlan = (data: FormData) => {
    const allDietPlans = {
      bulking: {
        'non-vegetarian': {
          calories: '2800-3200',
          protein: '150-180g',
          carbs: '350-400g',
          fats: '100-120g',
          meals: [
            { name: 'Breakfast', foods: ['Scrambled eggs with chicken', 'Omelet with turkey slices', 'Smoked salmon with boiled eggs'] },
            { name: 'Lunch', foods: ['Grilled chicken breast', 'Mutton curry', 'Fish fillet', 'Prawns stir-fry'] },
            { name: 'Pre-Workout', foods: ['Boiled eggs', 'Chicken soup'] },
            { name: 'Post-Workout', foods: ['Grilled chicken breast', 'Egg whites', 'Tuna fish'] },
            { name: 'Dinner', foods: ['Grilled fish', 'Roast chicken', 'Mutton kebab'] },
            { name: 'Evening Snack', foods: ['Boiled eggs', 'Chicken sausages', 'Turkey slices'] }
          ]
        },
        vegetarian: {
          calories: '2800-3200',
          protein: '150-180g',
          carbs: '350-400g',
          fats: '100-120g',
          meals: [
            { name: 'Breakfast', foods: ['Oatmeal with plant-based protein powder', 'Greek yogurt with berries', 'Tofu scramble'] },
            { name: 'Lunch', foods: ['Lentil soup', 'Brown rice', 'Mixed vegetables', 'Avocado'] },
            { name: 'Pre-Workout', foods: ['Banana', 'Almonds'] },
            { name: 'Post-Workout', foods: ['Protein shake', 'Sweet potato'] },
            { name: 'Dinner', foods: ['Black bean burgers', 'Quinoa', 'Steamed broccoli', 'Olive oil'] },
            { name: 'Evening Snack', foods: ['Cottage cheese', 'Nuts'] }
          ]
        },
        ketogenic: {
          calories: '2500-2800',
          protein: '130-150g',
          carbs: '50g or less',
          fats: '180-200g',
          meals: [
            { name: 'Breakfast', foods: ['Paneer (cottage cheese) cooked in ghee or butter', 'Unsweetened Greek yogurt with chia seeds', 'Half an avocado with olive oil'] },
            { name: 'Lunch', foods: ['Palak paneer (spinach + paneer in butter)', 'Zucchini noodles with cheese', 'Cauliflower rice cooked in ghee/olive oil'] },
            { name: 'Pre-Workout Snack', foods: ['A handful of almonds or walnut', 'Coconut chips'] },
            { name: 'Post-Workout Snack', foods: ['Plant-based protein shake', 'Grilled paneer with butter'] },
            { name: 'Dinner', foods: ['Mushrooms stuffed with cheese', 'Broccoli and cauliflower in cream sauce', 'Eggplant fried in olive oil'] },
            { name: 'Evening Snack', foods: ['Cheese cubes', 'A few olives', 'Flaxseed crackers with cream cheese'] }
          ]
        }
      },
      cutting: {
        'non-vegetarian': {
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
        },
        vegetarian: {
          calories: '1800-2200',
          protein: '140-160g',
          carbs: '150-200g',
          fats: '60-80g',
          meals: [
            { name: 'Breakfast', foods: ['Egg whites with spinach', 'Berries', 'Green tea'] },
            { name: 'Lunch', foods: ['Large salad with chickpeas and feta cheese'] },
            { name: 'Pre-Workout', foods: ['Apple', 'Black coffee'] },
            { name: 'Post-Workout', foods: ['Protein shake', 'Small banana'] },
            { name: 'Dinner', foods: ['Baked tofu or tempeh', 'Asparagus', 'Small portion sweet potato'] },
            { name: 'Evening Snack', foods: ['Greek yogurt (plain)'] }
          ]
        },
        ketogenic: {
          calories: '1500-1800',
          protein: '110-130g',
          carbs: '40g or less',
          fats: '100-120g',
          meals: [
            { name: 'Breakfast', foods: ['Scrambled eggs with cheese and spinach', 'Avocado with sea salt'] },
            { name: 'Lunch', foods: ['Salad with grilled chicken, bacon, and avocado', 'Olive oil vinaigrette'] },
            { name: 'Pre-Workout Snack', foods: ['Cheese stick', 'A few nuts'] },
            { name: 'Post-Workout Snack', foods: ['Keto protein shake', 'Hard-boiled egg'] },
            { name: 'Dinner', foods: ['Salmon with asparagus and butter', 'Broccoli roasted with cheese'] },
            { name: 'Evening Snack', foods: ['Olives', 'Pork rinds'] }
          ]
        }
      }
    };

    const selectedPlan = allDietPlans[data.goal as keyof typeof allDietPlans]?.[data.dietPreference as keyof typeof allDietPlans.bulking];
    
    // Fallback to a default plan if a specific plan is not found
    return selectedPlan || allDietPlans.bulking['non-vegetarian'];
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
      pdf.setTextColor(249, 115, 22);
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
      
    
      pdf.setFontSize(18);
      pdf.setTextColor(0, 0, 0);
      pdf.text('Workout Plan', 20, yPosition);
      yPosition += 10;
      
      generatedPlan.workout.forEach((day: WorkoutDay) => {
        if (yPosition > pageHeight - 40) {
          pdf.addPage();
          yPosition = 20;
        }
        
        pdf.setFontSize(14);
        pdf.setTextColor(249, 115, 22);
        pdf.text(`${day.day} - ${day.focus}`, 20, yPosition);
        yPosition += 8;
        
        pdf.setFontSize(10);
        pdf.setTextColor(0, 0, 0);
        day.exercises.forEach((exercise: Exercise) => {
          if (yPosition > pageHeight - 20) {
            pdf.addPage();
            yPosition = 20;
          }
          pdf.text(`• ${exercise.name}`, 25, yPosition);
          yPosition += 5;
        });
        yPosition += 5;
      });
      
      
      if (yPosition > pageHeight - 60) {
        pdf.addPage();
        yPosition = 20;
      }
      
      pdf.setFontSize(18);
      pdf.setTextColor(0, 0, 0);
      pdf.text('Nutrition Plan', 20, yPosition);
      yPosition += 15;
      
    
      pdf.setFontSize(14);
      pdf.setTextColor(249, 115, 22);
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
      
      
      pdf.setFontSize(14);
      pdf.setTextColor(249, 115, 22);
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
      
      pdf.setFontSize(8);
      pdf.setTextColor(150, 150, 150);
      pdf.text('Generated by FIT-LEE AI - Your Personal Fitness Coach', pageWidth / 2, pageHeight - 10, { align: 'center' });
      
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
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <TextReveal
            as="h1"
            text="FIT-LEE AI Trainer"
            className="display-lg text-5xl md:text-6xl text-foreground mb-4"
          />
          <BlurFade delay={0.2}>
            <p className="text-xl text-gray-400">
              AI-powered personalized workout and nutrition plans with exercise demonstrations
            </p>
          </BlurFade>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <BlurFade className="bg-card border border-border p-8">
            <h2 className="text-3xl mb-6 text-foreground">Plan Configuration</h2>
            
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
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-600 hover:border-primary/50'
                        }`}
                      >
                        <Icon className="w-6 h-6 mx-auto mb-2 text-primary" />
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
                            ? 'border-accent bg-accent/10'
                            : 'border-gray-600 hover:border-accent/50'
                        }`}
                      >
                        <Icon className="w-6 h-6 mx-auto mb-2 text-secondary" />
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
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-primary"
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
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-primary"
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
                  className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-primary"
                >
                  <option value="">Select Preference</option>
                  <option value="non-vegetarian">Non-Vegetarian</option>
                  <option value="vegetarian">Vegetarian</option>
                  <option value="ketogenic">Ketogenic</option>
                </select>
              </div>

              <button
                onClick={generatePlan}
                disabled={!isLoggedIn || isGenerating || !formData.goal || !formData.equipment || !formData.experience || !formData.workoutDays || !formData.dietPreference}
                className="w-full py-4 bg-primary text-primary-foreground font-bold uppercase tracking-wide transition-colors duration-200 hover:bg-primary-glow shadow-primary disabled:opacity-50 disabled:cursor-not-allowed"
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
          </BlurFade>

          <BlurFade delay={0.1} className="bg-card border border-border p-8">
            <h2 className="text-3xl mb-6 text-foreground">Your Personalized Plan</h2>
            
            {!generatedPlan ? (
              isGenerating ? (
                <div className="py-10">
                  <BarbellLoader label="Building your plan" width={260} className="mb-8" />
                  <Skeleton rows={3} />
                </div>
              ) : (
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-400">Fill out the form and generate your personalized plan</p>
                </div>
              )
            ) : (
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl mb-4 text-primary flex items-center">
                    <Dumbbell className="w-5 h-5 mr-2" />
                    Workout Plan
                  </h3>
                  <Stagger className="space-y-4 max-h-96 overflow-y-auto" stagger={0.06}>
                    {generatedPlan.workout.map((day: WorkoutDay, index: number) => (
                      <StaggerItem key={index} className="bg-gray-700/30 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-200 mb-3">{day.day} - {day.focus}</h4>
                        <div className="space-y-3">
                          {day.exercises.map((exercise: Exercise, exerciseIndex: number) => (
                            <div key={exerciseIndex} className="flex items-center justify-between">
                              <span className="text-sm text-gray-300 flex-1">• {exercise.name}</span>
                              {exercise.gifUrl && (
                                <div className="ml-4 flex-shrink-0">
                                  <img
                                    src={exercise.gifUrl}
                                    alt={`${exercise.name} demonstration`}
                                    className="w-20 h-20 rounded-md border border-gray-600 object-cover"
                                    loading="lazy"
                                  />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </StaggerItem>
                    ))}
                  </Stagger>
                </div>

                <div>
                  <h3 className="text-2xl mb-4 text-accent flex items-center">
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
                      <div className="col-span-2">
                        <span className="text-gray-400">Water:</span>
                        <span className="text-gray-200 ml-2">3-4 Liters</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 max-h-64 overflow-y-auto">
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
                    Guidelines
                  </h3>
                  
                  <div className="bg-gray-700/30 rounded-lg p-4">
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

                <button
                  onClick={downloadPDF}
                  disabled={isDownloading}
                  className="w-full py-3 bg-primary text-primary-foreground font-bold uppercase tracking-wide transition-colors duration-200 hover:bg-primary-glow shadow-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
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
          </BlurFade>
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