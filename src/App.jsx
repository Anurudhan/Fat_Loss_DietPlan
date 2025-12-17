import React, { useState } from 'react';
import DietForm from './components/DietForm';
import DietPlan from './components/DietPlan';
import { calculateCalories, generateWeeklyPlan } from './utils/generator';

function App() {
  const [plan, setPlan] = useState(null);
  const [userData, setUserData] = useState(null);

  const handleGenerate = (data) => {
    // 1. Calculate TDEE
    const tdee = calculateCalories(data.age, data.weight, data.activity);
    
    // 2. Determine reduction
    // Normal speed: -500 cal, Fast: -750 cal (safe limits)
    let deficit = data.speed === 'fast' ? 750 : 500;
    
    // Safety check: Min calories 1200 for women, 1500 men. 
    // Simplified: Don't go below 1200.
    let target = Math.max(1200, tdee - deficit);
    
    // 3. Generate Plan
    const weeklyPlan = generateWeeklyPlan(target, data.preference);
    
    setUserData({ ...data, tdee, target });
    setPlan(weeklyPlan);
  };

  const handleReset = () => {
    setPlan(null);
    setUserData(null);
  };

  return (
    <div className="container">
      <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem' }}>🍃 Fat Loss Diet Plan</h1>
        <p style={{ color: 'var(--text-light)' }}>
          Simple, Kerala-style diet plans tailored for you.
        </p>
      </header>

      {!plan ? (
        <DietForm onGenerate={handleGenerate} />
      ) : (
        <DietPlan plan={plan} userData={userData} onReset={handleReset} />
      )}
      
      <div className="credits">
        <p>Expert tip: Consistency is key. Drink water before every meal.</p>
      </div>
    </div>
  );
}

export default App;
