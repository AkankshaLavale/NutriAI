import React from 'react';
import { Target, TrendingUp, Activity } from 'lucide-react';

const GoalSelection = ({ onSelect }) => {
  return (
    <div className="app-container" style={{ justifyContent: 'center', alignItems: 'center' }}>
      <div className="glass-panel animate-fade-in" style={{ maxWidth: '600px', width: '100%', textAlign: 'center', padding: '3rem 2rem' }}>
        <h1 className="gradient-text" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>NutriAI</h1>
        <p style={{ marginBottom: '2.5rem', fontSize: '1.2rem' }}>Choose your primary objective to customize your AI recommendations.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem' }}>
          
          <div className="glass-panel" 
               style={{ cursor: 'pointer', transition: 'all var(--transition-fast)' }}
               onClick={() => onSelect('loss')}
               onMouseEnter={(e) => {
                 e.currentTarget.style.borderColor = 'var(--neon-green)';
                 e.currentTarget.style.boxShadow = '0 0 20px rgba(6, 214, 160, 0.2)';
               }}
               onMouseLeave={(e) => {
                 e.currentTarget.style.borderColor = 'var(--border-color)';
                 e.currentTarget.style.boxShadow = 'none';
               }}>
            <Target size={40} color="var(--neon-green)" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>Weight Loss</h3>
            <p style={{ fontSize: '0.9rem' }}>Caloric deficit & metabolism boosting</p>
          </div>

          <div className="glass-panel"
               style={{ cursor: 'pointer', transition: 'all var(--transition-fast)' }}
               onClick={() => onSelect('gain')}
               onMouseEnter={(e) => {
                 e.currentTarget.style.borderColor = 'var(--neon-purple)';
                 e.currentTarget.style.boxShadow = '0 0 20px rgba(157, 78, 221, 0.2)';
               }}
               onMouseLeave={(e) => {
                 e.currentTarget.style.borderColor = 'var(--border-color)';
                 e.currentTarget.style.boxShadow = 'none';
               }}>
            <TrendingUp size={40} color="var(--neon-purple)" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>Muscle Gain</h3>
            <p style={{ fontSize: '0.9rem' }}>High protein & caloric surplus</p>
          </div>

          <div className="glass-panel"
               style={{ cursor: 'pointer', transition: 'all var(--transition-fast)' }}
               onClick={() => onSelect('maintain')}
               onMouseEnter={(e) => {
                 e.currentTarget.style.borderColor = 'var(--neon-blue)';
                 e.currentTarget.style.boxShadow = '0 0 20px rgba(67, 97, 238, 0.2)';
               }}
               onMouseLeave={(e) => {
                 e.currentTarget.style.borderColor = 'var(--border-color)';
                 e.currentTarget.style.boxShadow = 'none';
               }}>
            <Activity size={40} color="var(--neon-blue)" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ marginBottom: '0.5rem' }}>Maintain</h3>
            <p style={{ fontSize: '0.9rem' }}>Balanced macros & holistic health</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default GoalSelection;
