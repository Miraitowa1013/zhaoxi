import React from 'react';
import { Sun, Moon, Coffee, Brain } from 'lucide-react';

const WelcomeCard = () => {
  const getCurrentGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 6) return { text: '夜深了', icon: Moon, color: 'bg-indigo-500' };
    if (hour < 12) return { text: '早安', icon: Sun, color: 'bg-orange-500' };
    if (hour < 18) return { text: '下午好', icon: Coffee, color: 'bg-blue-500' };
    return { text: '晚安', icon: Moon, color: 'bg-purple-500' };
  };

  const greeting = getCurrentGreeting();
  const Icon = greeting.icon;

  return (
    <div className="bg-white border border-gray-200 rounded-sm p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`w-12 h-12 ${greeting.color} rounded-sm flex items-center justify-center`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800 pixel-font">
              {greeting.text}，今天的学习计划完成了吗？
            </h1>
            <p className="text-gray-600">
              让每一次学习都更有成效
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Brain className="w-5 h-5 text-cyan-500" />
          <span className="text-sm text-gray-500">第 127 天学习</span>
        </div>
      </div>
    </div>
  );
};

export default WelcomeCard;
