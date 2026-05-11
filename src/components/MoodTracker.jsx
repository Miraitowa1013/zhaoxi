import React from 'react';
import { Smile, Meh, Frown, Heart } from 'lucide-react';

const MoodTracker = ({ currentMood, setCurrentMood }) => {
  const moodIcons = [
    { icon: Frown, label: '很难过', color: 'text-gray-500' },
    { icon: Meh, label: '一般', color: 'text-yellow-500' },
    { icon: Smile, label: '开心', color: 'text-green-500' },
    { icon: Heart, label: '超棒', color: 'text-red-500' },
  ];

  const getMoodIcon = (mood) => {
    if (mood <= 3) return moodIcons[0];
    if (mood <= 5) return moodIcons[1];
    if (mood <= 8) return moodIcons[2];
    return moodIcons[3];
  };

  const currentMoodIcon = getMoodIcon(currentMood);

  return (
    <div className="bg-white border border-gray-200 rounded-sm p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-4 pixel-font">此刻心情</h2>
      
      <div className="flex items-center justify-center mb-4">
        <currentMoodIcon.icon className={`w-10 h-10 ${currentMoodIcon.color}`} />
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-600 mb-2">
          <span>1分</span>
          <span>10分</span>
        </div>
        <input
          type="range"
          min="1"
          max="10"
          value={currentMood}
          onChange={(e) => setCurrentMood(parseInt(e.target.value))}
          className="w-full h-1 bg-gray-200 rounded-sm appearance-none cursor-pointer"
        />
      </div>
      
      <div className="text-center">
        <p className="text-base font-medium text-gray-800">
          {currentMoodIcon.label} ({currentMood}/10)
        </p>
        <p className="text-xs text-gray-600 mt-1">
          今天的心情指数
        </p>
      </div>
    </div>
  );
};

export default MoodTracker;
