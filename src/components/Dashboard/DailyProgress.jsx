import React, { useEffect, useState } from 'react';
import { Droplet } from 'lucide-react';

const DailyProgress = ({ stats }) => {
  const [animate, setAnimate] = useState(false);
  
  useEffect(() => {
    // trigger animations on mount
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const caloriePct = Math.min((stats.calories / stats.targetCalories) * 100, 100);
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (caloriePct / 100) * circumference;

  const MacroBar = ({ label, current, total, color }) => {
    const pct = Math.min((current / total) * 100, 100);
    return (
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem', fontSize: '0.9rem' }}>
          <span>{label}</span>
          <span style={{ color: 'var(--text-muted)' }}>{current}g / {total}g</span>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.1)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ 
            height: '100%', 
            width: animate ? `${pct}%` : '0%', 
            background: color,
            transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: `0 0 10px ${color}`
          }} />
        </div>
      </div>
    );
  };

  return (
    <div className="glass-panel">
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>Daily Progress</h2>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem' }}>
        {/* Circular Progress */}
        <div style={{ position: 'relative', width: '140px', height: '140px' }}>
          <svg width="140" height="140" style={{ transform: 'rotate(-90deg)' }}>
            <circle 
              cx="70" cy="70" r={radius} 
              stroke="rgba(255,255,255,0.1)" strokeWidth="12" fill="none" 
            />
            <circle 
              cx="70" cy="70" r={radius} 
              stroke="var(--neon-purple)" strokeWidth="12" fill="none" 
              strokeDasharray={circumference}
              strokeDashoffset={animate ? strokeDashoffset : circumference}
              style={{ transition: 'stroke-dashoffset 1.5s ease-out', filter: 'drop-shadow(0 0 4px rgba(157, 78, 221, 0.5))' }}
              strokeLinecap="round"
            />
          </svg>
          <div style={{ 
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' 
          }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{stats.calories}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>/ {stats.targetCalories} kcal</span>
          </div>
        </div>

        {/* Water Intake Mini Tracker */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Droplet size={20} color="var(--neon-cyan)" />
            <span style={{ fontWeight: '500' }}>Water Intake</span>
          </div>
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--neon-cyan)' }}>
            {stats.water} L <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>/ 4 L target</span>
          </div>
        </div>
      </div>

      <div>
        <MacroBar label="Protein" current={stats.protein || 0} total={stats.targetProtein || 150} color="var(--neon-blue)" />
        <MacroBar label="Carbs" current={stats.carbs || 0} total={stats.targetCarbs || 200} color="var(--neon-yellow)" />
        <MacroBar label="Fats" current={stats.fats || 0} total={stats.targetFats || 65} color="var(--neon-red)" />
      </div>
    </div>
  );
};

export default DailyProgress;
