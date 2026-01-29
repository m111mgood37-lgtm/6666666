
import React from 'react';
import { GameState, StoryLine } from '../types';
import { STORY_CONTENT } from '../constants';

interface EndingViewProps {
  state: GameState;
  onRestart: () => void;
}

const EndingView: React.FC<EndingViewProps> = ({ state, onRestart }) => {
  const content = STORY_CONTENT[state.storyLine!];
  const isWish = state.storyLine === StoryLine.WISH;
  const isPet = state.storyLine === StoryLine.PET;

  return (
    <div className="space-y-8 text-center animate-in zoom-in duration-700 min-h-[90vh] flex flex-col justify-center items-center p-4">
      <div className="text-9xl mb-4">🏆</div>
      
      <div className="space-y-2">
        <h1 className="text-4xl font-black text-gray-800">目标达成！</h1>
        <p className="text-gray-500 font-medium">恭喜你在 {state.currentDay} 天内完成了故事挑战</p>
      </div>

      <div className="bg-white p-8 rounded-[40px] custom-shadow w-full space-y-6">
        <div className="space-y-1">
          <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">总计储蓄</p>
          <p className="text-5xl font-black text-green-500">¥{state.balance}</p>
        </div>

        <div className="text-sm text-gray-600 bg-green-50 p-4 rounded-2xl border border-green-100 italic">
          {isWish ? (
            <span className="font-bold">“这波真的是血赚到底！所有的愿望碎片都已经集齐，你的运气已经由于这次持续的储蓄行为被彻底锁定了！”</span>
          ) : isPet ? (
            <span className="font-bold">“{state.selectedPet?.name} 已经成长为一个健康活泼的小天使啦！它摇着尾巴扑向你，解锁了终极成就「家有萌宝」，这份陪伴是金钱换不来的～”</span>
          ) : (
            <span className="font-bold">“坚持就是胜利！这一笔笔虚拟存款见证了你的自律与蜕变，你已经准备好迎接更美好的生活了。”</span>
          )}
        </div>
      </div>

      <button
        onClick={onRestart}
        className="w-full max-w-xs py-5 bg-blue-500 hover:bg-blue-600 text-white font-black rounded-3xl shadow-xl transition-all active:scale-95 text-lg"
      >
        开启新故事主线
      </button>
    </div>
  );
};

export default EndingView;
