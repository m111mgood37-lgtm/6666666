
import React, { useState, useEffect, useCallback } from 'react';
import { StoryLine, GameState, PetInfo, RebirthIdentity, DailyOption } from './types';
import { STORY_CONTENT, PET_OPTIONS, REBIRTH_IDENTITIES, MASCOT_GREETINGS } from './constants';
import { fetchDailyContent } from './services/geminiService';
import WelcomeView from './components/WelcomeView';
import InitView from './components/InitView';
import DailyView from './components/DailyView';
import SuccessView from './components/SuccessView';
import ProgressView from './components/ProgressView';
import EndingView from './components/EndingView';

const App: React.FC = () => {
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem('no_money_again_state');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse state", e);
      }
    }
    return {
      currentScene: 'WELCOME',
      storyLine: null,
      balance: 0,
      targetAmount: 0,
      currentDay: 1,
      totalDays: 21,
      selectedPet: null,
      selectedIdentity: null,
      history: []
    };
  });

  const [dailyData, setDailyData] = useState<{ scenario: string, options: DailyOption[] } | null>(null);
  const [lastFeedback, setLastFeedback] = useState<string>('');

  // Persist state
  useEffect(() => {
    localStorage.setItem('no_money_again_state', JSON.stringify(state));
  }, [state]);

  // Load daily content when moving to DAILY scene
  useEffect(() => {
    if (state.currentScene === 'DAILY' && state.storyLine) {
      fetchDailyContent(state.storyLine, state.currentDay, {
        petName: state.selectedPet?.name,
        identity: state.selectedIdentity?.virtual
      }).then(setDailyData);
    }
  }, [state.currentScene, state.currentDay, state.storyLine, state.selectedPet, state.selectedIdentity]);

  const handleStartStory = (line: StoryLine) => {
    setState(prev => ({ ...prev, storyLine: line, currentScene: 'INIT' }));
  };

  const handleConfirmInit = (target: number, pet?: PetInfo, identity?: RebirthIdentity) => {
    setState(prev => ({
      ...prev,
      targetAmount: target,
      selectedPet: pet || null,
      selectedIdentity: identity || null,
      currentScene: 'DAILY'
    }));
  };

  const handleSaveMoney = (option: DailyOption) => {
    const newBalance = state.balance + option.amount;
    const isFinished = state.currentDay >= state.totalDays || newBalance >= state.targetAmount;
    
    setLastFeedback(option.feedback);
    setState(prev => ({
      ...prev,
      balance: newBalance,
      history: [...prev.history, { day: prev.currentDay, amount: option.amount, text: option.text }],
      currentScene: isFinished ? 'ENDING' : 'SUCCESS'
    }));
  };

  const nextDay = () => {
    setState(prev => ({
      ...prev,
      currentDay: prev.currentDay + 1,
      currentScene: 'DAILY'
    }));
  };

  const goToProgress = () => {
    setState(prev => ({ ...prev, currentScene: 'PROGRESS' }));
  };

  const resetGame = () => {
    if (window.confirm("确定要重置所有进度吗？")) {
      localStorage.removeItem('no_money_again_state');
      window.location.reload();
    }
  };

  const renderScene = () => {
    switch (state.currentScene) {
      case 'WELCOME':
        return <WelcomeView onSelect={handleStartStory} />;
      case 'INIT':
        return <InitView 
          storyLine={state.storyLine!} 
          onConfirm={handleConfirmInit} 
          onBack={() => setState(prev => ({ ...prev, currentScene: 'WELCOME' }))}
        />;
      case 'DAILY':
        return dailyData ? (
          <DailyView 
            state={state} 
            scenario={dailyData.scenario} 
            options={dailyData.options} 
            onSave={handleSaveMoney} 
            onViewProgress={goToProgress}
          />
        ) : <div className="p-8 text-center text-gray-500">正在生成今日剧情...</div>;
      case 'SUCCESS':
        return <SuccessView 
          state={state} 
          feedback={lastFeedback} 
          onNext={nextDay} 
          onViewProgress={goToProgress}
        />;
      case 'PROGRESS':
        return <ProgressView 
          state={state} 
          onBack={() => setState(prev => ({ ...prev, currentScene: 'DAILY' }))} 
          onReset={resetGame}
        />;
      case 'ENDING':
        return <EndingView 
          state={state} 
          onRestart={resetGame}
        />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 relative overflow-hidden flex flex-col">
      {/* Global Background Elements */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-blue-50 to-transparent -z-10"></div>
      
      {/* Main Content Area */}
      <main className="flex-1 p-4 overflow-y-auto">
        {renderScene()}
      </main>

      {/* Footer Branding */}
      <footer className="p-4 text-center text-xs text-gray-400">
        《又没钱了》虚拟储蓄游戏 · 纯前端闭环运行
      </footer>
    </div>
  );
};

export default App;
