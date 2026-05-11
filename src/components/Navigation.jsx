import React from 'react';
import { Home, Clock, Bell, BookOpen, Heart, Settings } from 'lucide-react';

const Navigation = () => {
  const navItems = [
    { icon: Home, label: '首页', active: true },
    { icon: BookOpen, label: '备忘录' },
    { icon: Clock, label: '闹钟' },
    { icon: Bell, label: '提醒' },
    { icon: Heart, label: '心情' },
    { icon: Settings, label: '设置' },
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-blue-500 rounded-sm flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-800 pixel-font">朝夕</span>
          </div>
          
          <div className="flex items-center space-x-4">
            {navItems.map((item, index) => (
              <button
                key={index}
                className={`flex items-center space-x-1 px-2 py-1 rounded-sm transition-all duration-200 text-sm ${
                  item.active
                    ? 'bg-blue-100 text-blue-600'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
