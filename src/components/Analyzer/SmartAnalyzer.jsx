import React, { useState } from 'react';
import { PlusCircle, CheckCircle, ShieldAlert, Zap } from 'lucide-react';

const foodDatabase = {
  apple: { name: 'Apple', calories: 95, protein: 0, carbs: 25, fats: 0 },
  rice: { name: 'White Rice', calories: 205, protein: 4, carbs: 45, fats: 0 },
  egg: { name: 'Egg', calories: 78, protein: 6, carbs: 1, fats: 5 },
  burger: { name: 'Burger', calories: 540, protein: 15, carbs: 45, fats: 28 },
};

const SmartAnalyzer = ({ setDailyStats }) => {
  const [foodInput, setFoodInput] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleAddFood = async (e) => {
    e.preventDefault();
    if (!foodInput.trim()) return;

    setErrorMsg('');
    setSuccessMsg('');

    const searchKey = foodInput.toLowerCase().trim();
    let food = null;
    
    // Check if food exists in database via includes or exact match
    for (const [key, value] of Object.entries(foodDatabase)) {
      if (searchKey.includes(key)) {
        food = value;
        break;
      }
    }

    if (food) {
      try {
        // Send POST request to backend
        const response = await fetch('http://localhost:5000/api/add-food', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            calories: food.calories,
            protein: food.protein,
            carbs: food.carbs,
            fats: food.fats
          })
        });

        if (!response.ok) throw new Error('API request failed');
        const dbStats = await response.json();

        // Update global state dynamically
        setDailyStats(prev => ({
          ...prev,
          calories: dbStats.calories,
          protein: dbStats.protein,
          carbs: dbStats.carbs,
          fats: dbStats.fats
        }));

        // Success UX
        setSuccessMsg(`Food added ✅`);
        setFoodInput('');
        
        setTimeout(() => {
          setSuccessMsg('');
        }, 3000);
      } catch (err) {
        setErrorMsg('Error connecting to backend database.');
        setTimeout(() => setErrorMsg(''), 3000);
      }
    } else {
      // Error UX
      setErrorMsg(`We couldn't find "${foodInput}". Try apple, rice, egg, or burger.`);
      
      setTimeout(() => {
        setErrorMsg('');
      }, 3000);
    }
  };

  return (
    <div className="glass-panel" style={{ position: 'relative', overflow: 'hidden' }}>
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Zap size={20} color="var(--neon-yellow)" /> Smart Food Tracker
      </h2>

      <form onSubmit={handleAddFood} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        {/* Input */}
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input 
            type="text" 
            placeholder="E.g., burger, apple, or egg..." 
            className="input-field" 
            value={foodInput}
            onChange={(e) => setFoodInput(e.target.value)}
          />
          <button 
            type="submit" 
            className="btn-primary" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              background: 'linear-gradient(135deg, var(--neon-purple), var(--neon-blue))',
              whiteSpace: 'nowrap'
            }}
          >
            <PlusCircle size={18} /> Add Food
          </button>
        </div>

      </form>

      {/* Messages */}
      <div style={{ minHeight: '40px', marginTop: '1rem' }}>
        {successMsg && (
          <div className="animate-fade-in" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--neon-green)', background: 'rgba(6, 214, 160, 0.1)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(6, 214, 160, 0.3)' }}>
            <CheckCircle size={18} /> {successMsg}
          </div>
        )}

        {errorMsg && (
          <div className="animate-fade-in" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--neon-red)', background: 'rgba(239, 71, 111, 0.1)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(239, 71, 111, 0.3)' }}>
            <ShieldAlert size={18} /> {errorMsg}
          </div>
        )}
      </div>

    </div>
  );
};

export default SmartAnalyzer;
