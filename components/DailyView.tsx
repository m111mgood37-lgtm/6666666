
import React from 'react';
import { GameState, DailyOption, StoryLine } from '../types';
import { STORY_CONTENT } from '../constants';

interface DailyViewProps {
  state: GameState;
  scenario: string;
  options: DailyOption[];
  onSave: (opt: DailyOption) => void;
  onViewProgress: () => void;
}

const DailyView: React.FC<DailyViewProps> = ({ state, scenario, options, onSave, onViewProgress }) => {
  const content = STORY_CONTENT[state.storyLine!];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Top Ownership Bar */}
      <div className="flex justify-between items-center bg-white/80 backdrop-blur-sm p-3 rounded-2xl custom-shadow sticky top-0 z-10">
        <div className="flex items-center space-x-2">
          {state.storyLine === StoryLine.PET && (
            <div className="flex items-center bg-blue-50 px-2 py-1 rounded-full border border-blue-100">
              <span className="text-xl mr-1">{state.selectedPet?.icon}</span>
              <span className="text-xs font-bold text-blue-700">{state.selectedPet?.name}</span>
            </div>
          )}
          {state.storyLine === StoryLine.REBIRTH && (
            <div className="flex items-center bg-purple-50 px-2 py-1 rounded-full border border-purple-100">
              <span className="text-xl mr-1">{state.selectedIdentity?.icon}</span>
              <span className="text-xs font-bold text-purple-700">{state.selectedIdentity?.virtual}</span>
            </div>
          )}
          <span className="text-sm font-bold text-gray-500 ml-1">第 {state.currentDay} / {state.totalDays} 天</span>
        </div>
        <button onClick={onViewProgress} className="text-xs bg-gray-100 px-3 py-1 rounded-full hover:bg-gray-200 font-medium">
          查看进度
        </button>
      </div>

      {/* Daily Scenario */}
      <div className="bg-white p-6 rounded-3xl custom-shadow space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-800">今日剧情</h3>
          <span className="text-2xl">{content.icon}</span>
        </div>
        <p className="text-gray-700 leading-relaxed min-h-[80px]">
          {scenario}
        </p>
      </div>

      {/* Savings Options */}
      <div className="space-y-3">
        <h4 className="text-sm font-bold text-gray-400 px-2 uppercase tracking-widest">请选择你的回应方式</h4>
        <div className="space-y-3">
          {options.map((opt) => (
            <button
              key={opt.id}
              onClick={() => onSave(opt)}
              className="w-full p-4 text-left bg-white rounded-2xl custom-shadow card-hover border-l-4 border-blue-400 flex justify-between items-center group"
            >
              <div className="flex-1 pr-4">
                <p className="text-sm font-medium text-gray-800 group-hover:text-blue-600 transition-colors">
                  {opt.text}
                </p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-blue-500">¥{opt.amount}</div>
                <div className="text-[10px] text-gray-300 font-bold">虚拟存入</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DailyView;
