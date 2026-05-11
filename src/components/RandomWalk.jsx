import React, { useState } from 'react';
import { Shuffle, Calendar, MapPin } from 'lucide-react';

const RandomWalk = () => {
  const [currentMemory, setCurrentMemory] = useState(null);

  const memories = [
    {
      id: 1,
      text: '今天在咖啡店遇到了一个很有趣的人，聊了很多关于旅行的故事。',
      date: '2024-03-15',
      location: '星巴克咖啡',
      mood: 8
    },
    {
      id: 2,
      text: '跑步时看到了一只可爱的小狗，心情瞬间变好了。',
      date: '2024-03-10',
      location: '公园',
      mood: 9
    },
    {
      id: 3,
      text: '读完了一本很棒的书，感觉收获满满。',
      date: '2024-03-08',
      location: '家中',
      mood: 7
    }
  ];

  const getRandomMemory = () => {
    const randomIndex = Math.floor(Math.random() * memories.length);
    setCurrentMemory(memories[randomIndex]);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-sm p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800 pixel-font">随机漫步</h2>
        <button
          onClick={getRandomMemory}
          className="p-2 bg-blue-100 rounded-sm hover:bg-blue-200 transition-colors"
        >
          <Shuffle className="w-4 h-4 text-blue-600" />
        </button>
      </div>
      
      {currentMemory ? (
        <div className="space-y-3">
          <p className="text-gray-700 text-sm leading-relaxed">
            "{currentMemory.text}"
          </p>
          
          <div className="flex items-center space-x-4 text-xs text-gray-600">
            <div className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>{currentMemory.date}</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin className="w-3 h-3" />
              <span>{currentMemory.location}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-600">当时心情:</span>
            <div className="flex space-x-1">
              {[...Array(10)].map((_, i) => (
                <div
                  key={i}
                  className={`w-1.5 h-1.5 rounded-sm ${
                    i < currentMemory.mood ? 'bg-red-400' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-6">
          <p className="text-gray-500 text-sm mb-3">
            点击按钮，随机回顾一段美好记忆
          </p>
          <button
            onClick={getRandomMemory}
            className="px-3 py-1 bg-blue-500 text-white rounded-sm hover:bg-blue-600 transition-colors text-sm"
          >
            开始漫步
          </button>
        </div>
      )}
    </div>
  );
};

export default RandomWalk;
