
import React from 'react';
import { GameState, StoryLine } from '../types';
import { STORY_CONTENT } from '../constants';

interface SuccessViewProps {
  state: GameState;
  feedback: string;
  onNext: () => void;
  onViewProgress: () => void;
}

const SuccessView: React.FC<SuccessViewProps> = ({ state, feedback, onNext, onViewProgress }) => {
  const isWish = state.storyLine === StoryLine.WISH;
  const isPet = state.storyLine === StoryLine.PET;
  const content = STORY_CONTENT[state.storyLine!];

  return (
    <div className="flex flex-col items-center justify-center space-y-8 min-h-[80vh] animate-in zoom-in duration-500">
      {/* Celebration Icon */}
      <div className="relative">
        <div className="absolute inset-0 bg-yellow-400 blur-2xl opacity-20 animate-pulse"></div>
        <div className="text-8xl relative z-10">
          {isWish ? '🧧' : isPet ? state.selectedPet?.icon : '✨'}
        </div>
        {isWish && (
          <div className="absolute -top-4 -right-8 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full animate-bounce shadow-lg">
            {content.bargainLabel}
          </div>
        )}
      </div>

      <div className="text-center space-y-4">
        <h2 className="text-2xl font-black text-gray-800">存入成功！</h2>
        <div className="bg-white p-6 rounded-3xl custom-shadow max-w-xs mx-auto">
          <p className="text-gray-600 font-medium">
            {feedback}
          </p>
          {isPet && (
            <p className="text-xs text-blue-500 mt-2 font-bold italic">
              ✨ {state.selectedPet?.name} 蹭了蹭你的手，还翻了肚皮求贴贴～
            </p>
          )}
        </div>
      </div>

      <div className="w-full max-w-xs space-y-3">
        <button
          onClick={onNext}
          className="w-full py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-2xl shadow-lg transition-transform active:scale-95"
        >
          进入明天
        </button>
        <button
          onClick={onViewProgress}
          className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold rounded-2xl transition-all"
        >
          查看当前进度
        </button>
      </div>
    </div>
  );
};

export default SuccessView;
