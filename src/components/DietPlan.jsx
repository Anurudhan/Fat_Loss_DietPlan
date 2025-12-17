import React from 'react';

function DietPlan({ plan, userData, onReset }) {
  // Safe default
  if (!plan) return null;

  return (
    <div style={{ animation: 'fadeIn 0.5s ease' }}>
      <div className="card" style={{ background: '#E8F5E9', border: '1px solid #C8E6C9' }}>
        <h2>📝 Your Personalized Plan</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '1rem' }}>
          <div>
            <strong>Daily Target:</strong> <span style={{ fontSize: '1.2rem', color: 'var(--primary-dark)' }}>{Math.round(userData.target)} kcal</span>
          </div>
          <div>
            <strong>Maintenance (TDEE):</strong> {Math.round(userData.tdee)} kcal
          </div>
          <div>
            <strong>Water Intake:</strong> {plan[0].hydration}
          </div>
        </div>
      </div>

      <div className="grid-week">
        {plan.map((dayPlan, index) => (
          <div key={index} className="day-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>{dayPlan.day}</h3>
            
            <div className="meal-row">
              <span style={{ color: '#888' }}>Breakfast</span>
            </div>
            <div className="meal-name">{dayPlan.meals.breakfast.name}</div>
            <div style={{ fontSize: '0.8rem', color: '#666' }}>{dayPlan.meals.breakfast.desc}</div>

            <div className="meal-row">
              <span style={{ color: '#888' }}>Lunch</span>
            </div>
            <div className="meal-name">{dayPlan.meals.lunch.name}</div>
            <div style={{ fontSize: '0.8rem', color: '#666' }}>{dayPlan.meals.lunch.desc}</div>

            <div className="meal-row">
              <span style={{ color: '#888' }}>Dinner</span>
            </div>
            <div className="meal-name">{dayPlan.meals.dinner.name}</div>
            <div style={{ fontSize: '0.8rem', color: '#666' }}>{dayPlan.meals.dinner.desc}</div>

             <div className="meal-row" style={{ marginTop: '0.8rem', paddingTop: '0.5rem', borderTop: '1px dashed #ddd' }}>
               <span style={{ color: '#E65100', fontSize: '0.85rem' }}>Snack (Optional)</span>
            </div>
            <div className="meal-name" style={{ fontSize: '0.9rem' }}>{dayPlan.meals.snack.name}</div>

          </div>
        ))}
      </div>

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <button onClick={onReset} className="btn-secondary" style={{ width: 'auto', padding: '0.75rem 2rem' }}>
          ↻ Generate Again
        </button>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default DietPlan;
