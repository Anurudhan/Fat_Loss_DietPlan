import React, { useState } from 'react';

function DietForm({ onGenerate }) {
  const [formData, setFormData] = useState({
    age: '',
    weight: '', // in kg
    activity: 'sedentary',
    preference: 'non-veg',
    speed: 'normal'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.age || !formData.weight) {
      alert("Please fill in Age and Weight.");
      return;
    }
    onGenerate(formData);
  };

  return (
    <div className="card">
      <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>
        Tell us about yourself
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="age">Age</label>
          <input 
            type="number" 
            id="age" 
            name="age" 
            placeholder="e.g. 25"
            value={formData.age}
            onChange={handleChange}
            min="10"
            max="100"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="weight">Weight (kg)</label>
          <input 
            type="number" 
            id="weight" 
            name="weight" 
            placeholder="e.g. 70" 
            step="0.1"
            value={formData.weight}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="activity">Activity Level</label>
          <select 
            id="activity" 
            name="activity" 
            value={formData.activity} 
            onChange={handleChange}
          >
            <option value="sedentary">Sedentary (Little or no exercise)</option>
            <option value="light">Lightly Active (Exercise 1-3 days/week)</option>
            <option value="moderate">Moderately Active (Exercise 3-5 days/week)</option>
            <option value="active">Very Active (Hard exercise 6-7 days/week)</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="preference">Food Preference</label>
          <select 
            id="preference" 
            name="preference" 
            value={formData.preference} 
            onChange={handleChange}
          >
            <option value="non-veg">Non-Vegetarian (Fish/Chicken)</option>
            <option value="veg">Vegetarian</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="speed">Goal Speed</label>
          <select 
            id="speed" 
            name="speed" 
            value={formData.speed} 
            onChange={handleChange}
          >
            <option value="normal">Sustainable (0.5 kg / week)</option>
            <option value="fast">Aggressive (1 kg / week)</option>
          </select>
          <small style={{ color: '#888', display: 'block', marginTop: '5px' }}>
            Note: "Aggressive" reduces calories more drastically.
          </small>
        </div>

        <button type="submit" className="btn-primary">Generate Diet Plan</button>
      </form>
    </div>
  );
}

export default DietForm;
