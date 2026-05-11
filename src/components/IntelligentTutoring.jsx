import React, { useState } from 'react';
import { Brain, BookOpen, Target, Lightbulb, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

const IntelligentTutoring = () => {
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(null);
  
  const subjects = [
    { id: 'math', name: '数学', progress: 65, color: 'bg-blue-500' },
    { id: 'english', name: '英语', progress: 45, color: 'bg-green-500' },
    { id: 'physics', name: '物理', progress: 30, color: 'bg-purple-500' },
    { id: 'chemistry', name: '化学', progress: 20, color: 'bg-orange-500' }
  ];
  
  const lessons = {
    math: [
      { id: 1, title: '一元二次方程', difficulty: '中等', completed: true },
      { id: 2, title: '函数与图像', difficulty: '困难', completed: false },
      { id: 3, title: '概率统计基础', difficulty: '简单', completed: false }
    ],
    english: [
      { id: 1, title: '现在完成时', difficulty: '中等', completed: true },
      { id: 2, title: '定语从句', difficulty: '困难', completed: false },
      { id: 3, title: '阅读理解技巧', difficulty: '简单', completed: false }
    ],
    physics: [
      { id: 1, title: '牛顿运动定律', difficulty: '困难', completed: false },
      { id: 2, title: '能量守恒', difficulty: '中等', completed: false },
      { id: 3, title: '电磁学基础', difficulty: '困难', completed: false }
    ],
    chemistry: [
      { id: 1, title: '化学方程式', difficulty: '简单', completed: false },
      { id: 2, title: '有机化学基础', difficulty: '困难', completed: false },
      { id: 3, title: '化学反应速率', difficulty: '中等', completed: false }
    ]
  };
  
  const handleSubjectSelect = (subjectId) => {
    setSelectedSubject(subjectId);
    setCurrentLesson(null);
  };
  
  const handleLessonSelect = (lesson) => {
    setCurrentLesson(lesson);
  };
  
  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case '简单': return 'text-green-600 bg-green-100';
      case '中等': return 'text-yellow-600 bg-yellow-100';
      case '困难': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">智能辅导</h2>
        <Button variant="outline" size="sm">
          <Target className="mr-2 h-4 w-4" />
          学习目标设置
        </Button>
      </div>
      
      {!selectedSubject ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {subjects.map(subject => (
            <Card 
              key={subject.id} 
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => handleSubjectSelect(subject.id)}
            >
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <div className={`w-3 h-3 rounded-full ${subject.color} mr-2`}></div>
                    {subject.name}
                  </span>
                  <ChevronRight className="h-5 w-5 text-gray-400" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>学习进度</span>
                    <span className="font-medium">{subject.progress}%</span>
                  </div>
                  <Progress value={subject.progress} className="h-2" />
                  <p className="text-xs text-gray-500 mt-2">
                    已完成 {lessons[subject.id].filter(l => l.completed).length} / {lessons[subject.id].length} 课时
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setSelectedSubject(null)}
              className="mr-2"
            >
              ← 返回
            </Button>
            <h3 className="text-xl font-bold">
              {subjects.find(s => s.id === selectedSubject)?.name} 课程
            </h3>
          </div>
          
          {!currentLesson ? (
            <div className="grid grid-cols-1 gap-4">
              {lessons[selectedSubject].map(lesson => (
                <Card 
                  key={lesson.id} 
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleLessonSelect(lesson)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
                          lesson.completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {lesson.completed ? (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <BookOpen className="h-5 w-5" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium">{lesson.title}</h4>
                          <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(lesson.difficulty)}`}>
                            {lesson.difficulty}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lightbulb className="mr-2 h-5 w-5 text-yellow-500" />
                  {currentLesson.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-800 mb-2">课程介绍</h4>
                    <p className="text-sm text-blue-700">
                      本课程将详细介绍{currentLesson.title}的相关知识点，通过理论讲解和实例分析，帮助你深入理解并掌握核心概念。
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button className="w-full">
                      <BookOpen className="mr-2 h-4 w-4" />
                      开始学习
                    </Button>
                    <Button variant="outline" className="w-full">
                      <Brain className="mr-2 h-4 w-4" />
                      AI智能辅导
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
};

export default IntelligentTutoring;
