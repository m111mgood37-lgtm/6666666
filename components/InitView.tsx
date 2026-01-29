
import React, { useState } from 'react';
import { StoryLine, PetInfo, RebirthIdentity } from '../types';
import { PET_OPTIONS, REBIRTH_IDENTITIES, STORY_CONTENT } from '../constants';

interface InitViewProps {
  storyLine: StoryLine;
  onConfirm: (target: number, pet?: PetInfo, identity?: RebirthIdentity) => void;
  onBack: () => void;
}

const InitView: React.FC<InitViewProps> = ({ storyLine, onConfirm, onBack }) => {
  const [target, setTarget] = useState<number>(500);
  const [selectedPet, setSelectedPet] = useState<PetInfo>(PET_OPTIONS[1]); // Default cat
  const [selectedIdentity, setSelectedIdentity] = useState<RebirthIdentity>(REBIRTH_IDENTITIES[0]);

  const content = STORY_CONTENT[storyLine];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (target <= 0) {
      alert("请输入有效的存钱目标金额（需大于0）");
      return;
    }
    onConfirm(target, 
      storyLine === StoryLine.PET ? selectedPet : undefined, 
      storyLine === StoryLine.REBIRTH ? selectedIdentity : undefined
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <header className="flex items-center justify-between">
        <button onClick={onBack} className="text-gray-500 hover:text-gray-800 flex items-center">
          <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回
        </button>
        <h2 className="text-lg font-bold">{content.title}初始化</h2>
        <div className="w-10"></div>
      </header>

      <div className="bg-white p-6 rounded-3xl custom-shadow space-y-6">
        <div className="text-center space-y-2">
          <div className="text-5xl">{content.icon}</div>
          <p className="text-gray-600 italic">“{content.description}”</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Target Amount */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">设定你的故事目标金额 (元)</label>
            <input
              type="number"
              value={target}
              onChange={(e) => setTarget(Number(e.target.value))}
              className="w-full p-4 bg-slate-50 rounded-2xl border-2 border-transparent focus:border-blue-300 focus:outline-none text-xl font-bold text-center text-blue-600"
              placeholder="例如: 500"
            />
          </div>

          {/* Sub-Selection for PET */}
          {storyLine === StoryLine.PET && (
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">选择你想守护的萌宠品类</label>
              <div className="grid grid-cols-2 gap-3">
                {PET_OPTIONS.map((pet) => (
                  <button
                    key={pet.id}
                    type="button"
                    onClick={() => setSelectedPet(pet)}
                    className={`p-3 rounded-2xl flex flex-col items-center transition-all ${
                      selectedPet.id === pet.id 
                      ? 'bg-blue-100 border-2 border-blue-400' 
                      : 'bg-slate-50 border-2 border-transparent'
                    }`}
                  >
                    <span className="text-3xl mb-1">{pet.icon}</span>
                    <span className="text-sm font-bold">{pet.name}</span>
                    <span className="text-xs text-gray-400 capitalize">{pet.id}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sub-Selection for REBIRTH */}
          {storyLine === StoryLine.REBIRTH && (
            <div className="space-y-3">
              <label className="block text-sm font-medium text-gray-700">选择你的重生虚拟身份</label>
              <div className="space-y-3">
                <p className="text-xs text-gray-500 bg-yellow-50 p-2 rounded-lg border border-yellow-100">
                  是不是总被房东坑、被老板拿捏？快来选择你的重生身份，轻松破局！
                </p>
                {REBIRTH_IDENTITIES.map((idty) => (
                  <button
                    key={idty.virtual}
                    type="button"
                    onClick={() => setSelectedIdentity(idty)}
                    className={`w-full p-4 rounded-2xl text-left transition-all flex items-center border-2 ${
                      selectedIdentity.virtual === idty.virtual 
                      ? 'bg-purple-50 border-purple-400 shadow-md' 
                      : 'bg-slate-50 border-transparent'
                    }`}
                  >
                    <span className="text-3xl mr-4">{idty.icon}</span>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-purple-700">{idty.virtual}</span>
                        <span className="text-[10px] bg-purple-200 px-1.5 py-0.5 rounded uppercase font-bold text-purple-800">
                          {idty.real}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{idty.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-4 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-2xl shadow-lg transition-transform active:scale-95"
          >
            开启故事线
          </button>
        </form>
      </div>
    </div>
  );
};

export default InitView;
