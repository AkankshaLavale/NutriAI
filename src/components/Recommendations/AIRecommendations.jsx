import React from 'react';
import { ArrowRight, Lightbulb } from 'lucide-react';

const AIRecommendations = ({ userGoal, stats }) => {
  // Mock data based on goal
  const recs = {
    loss: {
      bad: { name: 'Cheeseburger', cals: 540 },
      good: { name: 'Grilled Chicken Salad', cals: 320, diff: '-220' },
      reason: 'Saves calories, increases protein & fiber.'
    },
    gain: {
      bad: { name: 'Cereal Bowl', cals: 210 },
      good: { name: 'Oatmeal & Protein Shake', cals: 550, diff: '+340' },
      reason: 'Perfect surplus for muscle synthesis.'
    },
    maintain: {
      bad: { name: 'Fried Rice', cals: 450 },
      good: { name: 'Quinoa Bowl', cals: 350, diff: 'Better Macros' },
      reason: 'Sustained energy without a sugar crash.'
    }
  };

  const activeRec = recs[userGoal] || recs.maintain;
  const calsRemaining = (stats?.targetCalories || 2000) - (stats?.calories || 0);

  return (
    <div className="glass-panel">
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Lightbulb size={20} color="var(--neon-purple)" /> AI Recommendations
      </h2>

      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
        You have <strong>{calsRemaining > 0 ? calsRemaining : 0} kcal remaining</strong>! Based on your logged meals and <strong>{userGoal}</strong> goal, here is a smarter swap for your next meal:
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
        
        {/* Bad Option */}
        <div style={{ flex: 1, textAlign: 'center', opacity: 0.7 }}>
          <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🍔</div>
          <div style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--neon-red)' }}>{activeRec.bad.name}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{activeRec.bad.cals} kcal</div>
        </div>

        <ArrowRight size={24} color="var(--text-muted)" />

        {/* Good Option */}
        <div style={{ flex: 1, textAlign: 'center', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '-15px', right: '-10px', background: 'var(--neon-green)', color: '#000', fontSize: '0.7rem', fontWeight: 'bold', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-full)' }}>
            BEST CHOICE
          </div>
          <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>🥗</div>
          <div style={{ fontSize: '0.9rem', fontWeight: '500', color: 'var(--neon-green)' }}>{activeRec.good.name}</div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{activeRec.good.cals} kcal ({activeRec.good.diff})</div>
        </div>
      </div>

      <div style={{ marginTop: '1rem', padding: '0.8rem', background: 'rgba(157, 78, 221, 0.1)', border: '1px solid rgba(157, 78, 221, 0.3)', borderRadius: 'var(--radius-sm)', fontSize: '0.9rem' }}>
        <strong>Why?</strong> {activeRec.reason}
      </div>
    </div>
  );
};

export default AIRecommendations;
