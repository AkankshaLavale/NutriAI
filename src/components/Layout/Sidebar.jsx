import React from 'react';
import { Home, PieChart, Activity, Settings, LogOut, Hexagon } from 'lucide-react';

const Sidebar = ({ userGoal, onResetGoal }) => {
  return (
    <aside style={{
      width: '80px',
      borderRight: '1px solid var(--border-color)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '2rem 0',
      background: 'rgba(5, 5, 15, 0.6)',
      backdropFilter: 'blur(10px)',
      position: 'sticky',
      top: 0,
      height: '100vh',
    }}>
      <div style={{ marginBottom: 'auto', display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
        <div style={{ color: 'var(--neon-cyan)', cursor: 'pointer' }} title="NutriAI">
          <Hexagon size={36} fill="var(--neon-purple)" stroke="var(--neon-cyan)" strokeWidth={1} />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <button className="icon-button" style={{ color: 'var(--neon-cyan)' }}>
            <Home size={24} />
          </button>
          <button className="icon-button">
            <PieChart size={24} />
          </button>
          <button className="icon-button">
            <Activity size={24} />
          </button>
          <button className="icon-button">
            <Settings size={24} />
          </button>
        </div>
      </div>
      
      <div>
        <button className="icon-button" onClick={onResetGoal} title="Reset Goal" style={{ color: 'var(--neon-red)' }}>
          <LogOut size={24} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
