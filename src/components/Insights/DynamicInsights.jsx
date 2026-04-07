import React from 'react';
import { Sparkles, TrendingDown, TrendingUp } from 'lucide-react';

const DynamicInsights = ({ stats, userGoal }) => {
  return (
    <div className="glass-panel" style={{ height: '100%' }}>
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Sparkles size={20} color="var(--neon-blue)" /> Smart Insights
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        {/* Insight 1 */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
          <div style={{ background: 'rgba(67, 97, 238, 0.1)', padding: '0.5rem', borderRadius: 'var(--radius-full)' }}>
            <TrendingUp size={18} color="var(--neon-blue)" />
          </div>
          <div>
            <h4 style={{ marginBottom: '0.2rem', fontSize: '0.95rem' }}>Great job on Protein!</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              You've hit <strong>{Math.round(((stats.protein || 0) / (stats.targetProtein || 150)) * 100)}%</strong> of your daily protein goal. This is crucial for your {userGoal === 'gain' ? 'muscle gain' : 'preservation'} target.
            </p>
          </div>
        </div>

        {/* Insight 2 */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
          <div style={{ background: 'rgba(239, 71, 111, 0.1)', padding: '0.5rem', borderRadius: 'var(--radius-full)' }}>
            <TrendingDown size={18} color="var(--neon-red)" />
          </div>
          <div>
            <h4 style={{ marginBottom: '0.2rem', fontSize: '0.95rem' }}>Sugar intake warning</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              You consumed <strong>15% more sugar</strong> than yesterday. Try swapping your afternoon snack for a piece of fruit!
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DynamicInsights;
