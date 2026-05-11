import React, { useState } from 'react';
import { Check, Droplets, Dumbbell, Book, Coffee } from 'lucide-react';

const HabitTracker = () => {
  const [habits, setHabits] = useState([
    { id: 1, icon: Droplets, label: '喝水', completed: true, streak: 7 },
    { id: 2, icon: Dumbbell, label: '运动', completed: false, streak: 3 },
    { id: 3, icon: Book, label: '阅读', completed: true, streak: 12 },
    { id: 4, icon: Coffee, label: '冥想', completed: false, streak: 5 },
  ]);

  const toggleHabit = (id) => {
    setHabits(habits.map(habit => 
      habit.id === id ? { ...habit, completed: !habit.completed } : habit
    ));
  };

  return (
    <div className="bg-white border border-gray-200 rounded-sm p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-4 pixel-font">微习惯</h2>
      
      <div className="space-y-3">
        {habits.map((habit) => (
          <div
            key={habit.id}
            className={`flex items-center justify-between p-3 rounded-sm transition-all duration-200 ${
              habit.completed 
                ? 'bg-green-50 border border-green-200' 
                : 'bg-gray-50 border border-gray-200'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-sm flex items-center justify-center ${
                habit.completed ? 'bg-green-100' : 'bg-gray-100'
              }`}>
                <habit.icon className={`w-4 h-4 ${
                  habit.completed ? 'text-green-600' : 'text-gray-600'
                }`} />
              </div>
              <div>
                <p className="font-medium text-gray-800 text-sm">{habit.label}</p>
                <p className="text-xs text-gray-600">连续 {habit.streak} 天</p>
              </div>
            </div>
            
            <button
              onClick={() => toggleHabit(habit.id)}
              className={`w-6 h-6 rounded-sm flex items-center justify-center transition-all duration-200 ${
                habit.completed
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-200 text-gray-400 hover:bg-green-100 hover:text-green-600'
              }`}
            >
              <Check className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HabitTracker;
