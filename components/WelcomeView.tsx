
import React from 'react';
import { StoryLine } from '../types';
import { STORY_CONTENT, MASCOT_GREETINGS } from '../constants';

interface WelcomeViewProps {
  onSelect: (line: StoryLine) => void;
}

const WelcomeView: React.FC<WelcomeViewProps> = ({ onSelect }) => {
  const greeting = MASCOT_GREETINGS[Math.floor(Math.random() * MASCOT_GREETINGS.length)];

  // Order: Wish -> Pet -> WeightLoss -> Rebirth
  const orderedLines = [StoryLine.WISH, StoryLine.PET, StoryLine.WEIGHT_LOSS, StoryLine.REBIRTH];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Mascot Section */}
      <div className="flex items-center space-x-4 bg-white p-6 rounded-3xl custom-shadow">
        <div className="text-6xl animate-mascot">🐷</div>
        <div className="flex-1">
          <p className="text-gray-700 font-medium leading-relaxed">
            {greeting}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-xl font-bold text-gray-800 px-2">开启你的储蓄故事线</h2>
        <div className="grid grid-cols-1 gap-4">
          {orderedLines.map((line) => {
            const content = STORY_CONTENT[line];
            return (
              <button
                key={line}
                onClick={() => onSelect(line)}
                className="flex items-center text-left bg-white p-4 rounded-2xl custom-shadow card-hover border-2 border-transparent hover:border-blue-200"
              >
                <div className="text-4xl mr-4">{content.icon}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">{content.title}</h3>
                  <p className="text-xs text-blue-500 font-medium mb-1">{content.subtitle}</p>
                  <p className="text-sm text-gray-500 line-clamp-1">{content.description}</p>
                </div>
                <div className="text-gray-300">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WelcomeView;
