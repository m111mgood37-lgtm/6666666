
import React from 'react';
import { GameState, StoryLine } from '../types';

interface ProgressViewProps {
  state: GameState;
  onBack: () => void;
  onReset: () => void;
}

const ProgressView: React.FC<ProgressViewProps> = ({ state, onBack, onReset }) => {
  const percent = Math.min(100, Math.round((state.balance / state.targetAmount) * 100));
  
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center justify-between">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-800 flex items-center">
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          继续剧情
        </button>
        <h2 className="text-lg font-bold">故事看板</h2>
        <div className="w-10"></div>
      </header>

      {/* Progress Main Card */}
      <div className="bg-white p-6 rounded-3xl custom-shadow space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">当前积累金</p>
            <h3 className="text-4xl font-black text-blue-500">¥{state.balance}</h3>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">目标</p>
            <p className="text-lg font-bold text-gray-600">¥{state.targetAmount}</p>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="space-y-2">
          <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-1000" 
              style={{ width: `${percent}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-[10px] font-bold text-gray-400">
            <span>进度 {percent}%</span>
            <span>剩余天数 {state.totalDays - state.currentDay + 1}天</span>
          </div>
        </div>
      </div>

      {/* History List */}
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-gray-400 px-2">存钱日志</h4>
        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {state.history.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl text-center text-gray-300 italic">
              暂无日志
            </div>
          ) : (
            [...state.history].reverse().map((item, idx) => (
              <div key={idx} className="bg-white p-3 rounded-xl custom-shadow flex justify-between items-center text-sm">
                <div className="flex items-center">
                  <span className="w-8 h-8 flex items-center justify-center bg-blue-50 text-blue-500 rounded-lg font-bold mr-3">D{item.day}</span>
                  <span className="text-gray-600 font-medium line-clamp-1">{item.text}</span>
                </div>
                <span className="font-bold text-green-500 ml-2">+¥{item.amount}</span>
              </div>
            ))
          )}
        </div>
      </div>

      <button 
        onClick={onReset}
        className="w-full py-3 text-red-400 hover:text-red-500 font-medium text-sm transition-colors"
      >
        放弃当前进度，重置游戏
      </button>
    </div>
  );
};

export default ProgressView;
