import React, { useState } from 'react';
import { Calendar, Clock, BookOpen, Target, CheckCircle, Plus, Trash2, Edit3, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const StudyPlan = () => {
  const navigate = useNavigate();
  const [planTitle, setPlanTitle] = useState('');
  const [planDescription, setPlanDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState('');
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '', dueDate: '' });
  const [activeTab, setActiveTab] = useState('overview');

  // 添加学习目标
  const addGoal = () => {
    if (newGoal.trim()) {
      setGoals([...goals, { id: Date.now(), text: newGoal, completed: false }]);
      setNewGoal('');
      toast.success('学习目标已添加');
    }
  };

  // 删除学习目标
  const removeGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id));
    toast.info('学习目标已删除');
  };

  // 切换学习目标完成状态
  const toggleGoal = (id) => {
    setGoals(goals.map(goal => 
      goal.id === id ? { ...goal, completed: !goal.completed } : goal
    ));
  };

  // 添加学习任务
  const addTask = () => {
    if (newTask.title.trim()) {
      setTasks([...tasks, { 
        id: Date.now(), 
        title: newTask.title, 
        description: newTask.description,
        dueDate: newTask.dueDate,
        completed: false 
      }]);
      setNewTask({ title: '', description: '', dueDate: '' });
      toast.success('学习任务已添加');
    }
  };

  // 删除学习任务
  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
    toast.info('学习任务已删除');
  };

  // 切换学习任务完成状态
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // 保存学习计划
  const savePlan = () => {
    if (!planTitle.trim()) {
      toast.error('请输入学习计划标题');
      return;
    }
    
    // 这里可以添加保存到后端的逻辑
    toast.success('学习计划已保存', {
      description: `"${planTitle}" 已成功创建`,
      duration: 3000,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => navigate('/')}
            className="mr-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            返回主界面
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">学习计划制定</h1>
            <p className="text-gray-600">创建个性化的学习计划，提高学习效率</p>
          </div>
        </div>

        {/* 计划基本信息 */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BookOpen className="mr-2 h-5 w-5" />
              计划基本信息
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">计划标题</label>
              <Input
                value={planTitle}
                onChange={(e) => setPlanTitle(e.target.value)}
                placeholder="例如：30天掌握React基础"
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">计划描述</label>
              <Textarea
                value={planDescription}
                onChange={(e) => setPlanDescription(e.target.value)}
                placeholder="描述这个学习计划的目标和内容..."
                className="w-full h-24"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">开始日期</label>
                <Input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">结束日期</label>
                <Input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 标签页导航 */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'overview'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                概览
              </button>
              <button
                onClick={() => setActiveTab('goals')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'goals'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                学习目标
              </button>
              <button
                onClick={() => setActiveTab('tasks')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'tasks'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                学习任务
              </button>
            </nav>
          </div>
        </div>

        {/* 标签页内容 */}
        {activeTab === 'overview' && (
          <Card>
            <CardHeader>
              <CardTitle>计划概览</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center">
                      <Target className="h-8 w-8 text-blue-500 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-600">学习目标</p>
                        <p className="text-2xl font-bold text-blue-600">{goals.length}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center">
                      <CheckCircle className="h-8 w-8 text-green-500 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-600">已完成目标</p>
                        <p className="text-2xl font-bold text-green-600">
                          {goals.filter(g => g.completed).length}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="flex items-center">
                      <Clock className="h-8 w-8 text-purple-500 mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-600">学习任务</p>
                        <p className="text-2xl font-bold text-purple-600">{tasks.length}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-3">最近任务</h3>
                  {tasks.length > 0 ? (
                    <div className="space-y-2">
                      {tasks.slice(0, 3).map(task => (
                        <div key={task.id} className="flex items-center p-3 bg-white border rounded-lg">
                          <CheckCircle 
                            className={`h-5 w-5 mr-3 cursor-pointer ${
                              task.completed ? 'text-green-500' : 'text-gray-300'
                            }`}
                            onClick={() => toggleTask(task.id)}
                          />
                          <div className="flex-1">
                            <p className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                              {task.title}
                            </p>
                            {task.dueDate && (
                              <p className="text-xs text-gray-500">截止日期: {task.dueDate}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-4">暂无学习任务</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'goals' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="mr-2 h-5 w-5" />
                学习目标
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex space-x-2">
                  <Input
                    value={newGoal}
                    onChange={(e) => setNewGoal(e.target.value)}
                    placeholder="添加新的学习目标..."
                    className="flex-1"
                    onKeyPress={(e) => e.key === 'Enter' && addGoal()}
                  />
                  <Button onClick={addGoal}>
                    <Plus className="h-4 w-4 mr-1" />
                    添加
                  </Button>
                </div>

                <div className="space-y-2">
                  {goals.length > 0 ? (
                    goals.map(goal => (
                      <div key={goal.id} className="flex items-center p-3 bg-white border rounded-lg">
                        <CheckCircle 
                          className={`h-5 w-5 mr-3 cursor-pointer ${
                            goal.completed ? 'text-green-500' : 'text-gray-300'
                          }`}
                          onClick={() => toggleGoal(goal.id)}
                        />
                        <div className="flex-1">
                          <p className={`font-medium ${goal.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                            {goal.text}
                          </p>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => removeGoal(goal.id)}
                        >
                          <Trash2 className="h-4 w-4 text-gray-400 hover:text-red-500" />
                        </Button>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-4">暂无学习目标，请添加</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'tasks' && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="mr-2 h-5 w-5" />
                学习任务
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                  <Input
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    placeholder="任务标题..."
                    className="w-full"
                  />
                  <Textarea
                    value={newTask.description}
                    onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                    placeholder="任务描述..."
                    className="w-full h-20"
                  />
                  <div className="flex space-x-2">
                    <Input
                      type="date"
                      value={newTask.dueDate}
                      onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                      className="flex-1"
                    />
                    <Button onClick={addTask}>
                      <Plus className="h-4 w-4 mr-1" />
                      添加任务
                    </Button>
                  </div>
                </div>

                <div className="space-y-3">
                  {tasks.length > 0 ? (
                    tasks.map(task => (
                      <div key={task.id} className="p-4 bg-white border rounded-lg">
                        <div className="flex items-start">
                          <CheckCircle 
                            className={`h-5 w-5 mr-3 mt-0.5 cursor-pointer ${
                              task.completed ? 'text-green-500' : 'text-gray-300'
                            }`}
                            onClick={() => toggleTask(task.id)}
                          />
                          <div className="flex-1">
                            <h4 className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                              {task.title}
                            </h4>
                            {task.description && (
                              <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                            )}
                            {task.dueDate && (
                              <div className="flex items-center mt-2">
                                <Calendar className="h-4 w-4 text-gray-400 mr-1" />
                                <span className="text-xs text-gray-500">截止日期: {task.dueDate}</span>
                              </div>
                            )}
                          </div>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => removeTask(task.id)}
                          >
                            <Trash2 className="h-4 w-4 text-gray-400 hover:text-red-500" />
                          </Button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-4">暂无学习任务，请添加</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 保存按钮 */}
        <div className="mt-8 flex justify-end">
          <Button onClick={savePlan} size="lg">
            <BookOpen className="mr-2 h-5 w-5" />
            保存学习计划
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StudyPlan;
