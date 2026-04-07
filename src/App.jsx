import React, { useState, useEffect } from 'react';
import './App.css';
import Sidebar from './components/Layout/Sidebar';
import GoalSelection from './components/Onboarding/GoalSelection';
import DailyProgress from './components/Dashboard/DailyProgress';
import SmartAnalyzer from './components/Analyzer/SmartAnalyzer';
import AIRecommendations from './components/Recommendations/AIRecommendations';
import DynamicInsights from './components/Insights/DynamicInsights';

function App() {
  const [userGoal, setUserGoal] = useState(null); // 'loss', 'gain', 'maintain'
  const [isLoading, setIsLoading] = useState(true);
  
  // Daily Tracking State
  const [dailyStats, setDailyStats] = useState({
    calories: 0,
    targetCalories: 2000,
    protein: 0,
    carbs: 0,
    fats: 0,
    water: 0,
    streak: 0
  });

  // Fetch initial data from backend on mount
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/daily-stats');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        setDailyStats(prev => ({
          ...prev,
          ...data
        }));
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Handle Goal Setting
  const handleSetGoal = (goal) => {
    setUserGoal(goal);
    
    let targetCalories = 2000;
    let targetProtein = 150;
    let targetCarbs = 200;
    let targetFats = 65;
    
    if (goal === 'loss') { targetCalories = 1600; targetProtein = 160; targetCarbs = 120; targetFats = 50; }
    if (goal === 'gain') { targetCalories = 2800; targetProtein = 200; targetCarbs = 350; targetFats = 90; }
    
    setDailyStats(prev => ({
      ...prev,
      targetCalories,
      targetProtein,
      targetCarbs,
      targetFats
    }));
  };

  if (isLoading) {
    return (
      <div className="app-container" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <h2 className="gradient-text animate-pulse">Loading NutriAI...</h2>
      </div>
    );
  }

  if (!userGoal) {
    return <GoalSelection onSelect={handleSetGoal} />;
  }

  return (
    <div className="app-container">
      <Sidebar userGoal={userGoal} onResetGoal={() => setUserGoal(null)} />
      
      <main className="dashboard-content animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 className="gradient-text">Welcome back!</h1>
            <p>You're on a {dailyStats.streak || 0} day streak. Keep it up! 🔥</p>
          </div>
          <div className="glass-panel" style={{ padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-full)' }}>
            <span style={{ color: 'var(--neon-green)', fontWeight: 'bold' }}>Goal:</span> {
              userGoal === 'loss' ? 'Weight Loss' : userGoal === 'gain' ? 'Muscle Gain' : 'Maintain'
            }
          </div>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {/* Main layout columns */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <DailyProgress stats={dailyStats} />
            <DynamicInsights stats={dailyStats} userGoal={userGoal} />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <SmartAnalyzer setDailyStats={setDailyStats} />
            <AIRecommendations userGoal={userGoal} stats={dailyStats} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
