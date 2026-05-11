import React from 'react';
import { CheckCircle, Clock, BookOpen, Brain } from 'lucide-react';

const TodayOverview = () => {
  const todayStats = [
    { icon: CheckCircle, label: '已完成', value: '5', color: 'text-green-600' },
    { icon: Clock, label: '学习时长', value: '3.5h', color: 'text-blue-600' },
    { icon: BookOpen, label: '知识点', value: '12', color: 'text-orange-600' },
    { icon: Brain, label: 'AI问答', value: '8', color: 'text-cyan-600' },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-sm p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-4 pixel-font">今日学习概览</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {todayStats.map((stat, index) => (
          <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-sm">
            <stat.icon className={`w-5 h-5 ${stat.color}`} />
            <div>
              <div className="text-xl font-bold text-gray-800">{stat.value}</div>
              <div className="text-xs text-gray-600">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodayOverview;
