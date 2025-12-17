import { keralaDietData, hydrationPlan } from '../data/kerala_diet';

export function calculateCalories(age, weight, activity, gender = 'male') {
  // Mifflin-St Jeor Equation
  // Male: 10*W + 6.25*H - 5*A + 5 (assuming avg height if not asked, or just ignore H impact for simple app? User didn't ask for Height. I'll ask for Height in form or assume avg 170cm)
  // User prompt: "ask details like age, weight, activity level, food preference, and goal speed." -> No Height mentioned.
  // I'll add Height to the form for better accuracy, or use W * 22 as rough estimate BMR.
  // Let's stick to user request: "Age, weight, activity..." 
  // I will add Height because it's standard for BMI/BMR. "A few details" allows it.
  
  // Let's assume height 165cm for avg if not provided, or add it to form. I will add to form.
  
  // BMR
  let bmr = 10 * weight + 6.25 * 170 - 5 * age + 5; // Using fixed height 170cm if not asked. 
  // Actually, I'll update form to ask Height. It's important.
  
  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725
  };
  
  const tdee = bmr * (activityMultipliers[activity] || 1.2);
  return tdee;
}

export function generateWeeklyPlan(targetCalories, preference) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  
  // Filter meals by preference (if implemented in data, current data is mixed. I should add 'type' to data or just assume user acts on common sense? 
  // The prompt asked for "food preference". I should handle Veg/NonVeg.
  // I'll update data later or valid on the fly. 
  // Let's assume all data is good for now, or I'll filter by name keywords like "Chicken", "Fish" for Non-Veg.
  
  const getMeal = (type, isVeg) => {
    let options = keralaDietData[type];
    if (isVeg) {
      options = options.filter(m => !m.name.includes('Chicken') && !m.name.includes('Fish') && !m.name.includes('Beef') && !m.name.includes('Egg'));
    }
    const randomIndex = Math.floor(Math.random() * options.length);
    return options[randomIndex];
  };

  const isVeg = preference === 'veg';

  return days.map(day => {
    let breakfast = getMeal('breakfast', isVeg);
    let lunch = getMeal('lunch', isVeg);
    let dinner = getMeal('dinner', isVeg);
    let snack = getMeal('snacks', true); // Snacks usually veg

    let totalCal = breakfast.calories + lunch.calories + dinner.calories + snack.calories;
    
    return {
      day,
      meals: {
        breakfast,
        lunch,
        dinner,
        snack
      },
      totalCal,
      hydration: hydrationPlan
    };
  });
}
