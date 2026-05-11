import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Calendar, TrendingUp, Clock, BookOpen, Target, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const DataAnalytics = () => {
  const [timeRange, setTimeRange] = useState('week');
  const [activeTab, setActiveTab] = useState('overview');
  
  // 学习时间数据
  const studyTimeData = [
    { name: '周一', 数学: 120, 英语: 90, 物理: 60 },
    { name: '周二', 数学: 90, 英语: 120, 物理: 45 },
    { name: '周三', 数学: 150, 英语: 60, 物理: 90 },
    { name: '周四', 数学: 60, 英语: 150, 物理: 120 },
    { name: '周五', 数学: 120, 英语: 90, 物理: 60 },
    { name: '周六', 数学: 180, 英语: 120, 物理: 90 },
    { name: '周日', 数学: 90, 英语: 60, 物理: 120 }
  ];
  
  // 学科分布数据
  const subjectDistribution = [
    { name: '数学', value: 35, color: '#3b82f6' },
    { name: '英语', value: 25, color: '#10b981' },
    { name: '物理', value: 20, color: '#8b5cf6' },
    { name: '化学', value: 15, color: '#f59e0b' },
    { name: '其他', value: 5, color: '#6b7280' }
  ];
  
  // 学习效率趋势
  const efficiencyTrend = [
    { date: '4/1', efficiency: 65 },
    { date: '4/2', efficiency: 70 },
    { date: '4/3', efficiency: 68 },
    { date: '4/4', efficiency: 75 },
    { date: '4/5', efficiency: 80 },
    { date: '4/6', efficiency: 82 },
    { date: '4/7', efficiency: 85 }
  ];
  
  // 学习目标完成情况
  const goalCompletion = [
    { subject: '数学', completed: 8, total: 10 },
    { subject: '英语', completed: 6, total: 8 },
    { subject: '物理', completed: 4, total: 6 },
    { subject: '化学', completed: 3, total: 5 }
  ];
  
  const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#6b7280'];
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">数据分析</h2>
        <div className="flex items-center space-x-4">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="选择时间范围" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">本周</SelectItem>
              <SelectItem value="month">本月</SelectItem>
              <SelectItem value="quarter">本季度</SelectItem>
              <SelectItem value="year">本年</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            自定义范围
          </Button>
        </div>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-4 mb-6">
          <TabsTrigger value="overview">概览</TabsTrigger>
          <TabsTrigger value="time">学习时间</TabsTrigger>
          <TabsTrigger value="subjects">学科分析</TabsTrigger>
          <TabsTrigger value="goals">目标达成</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">总学习时间</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24.5 小时</div>
                <p className="text-xs text-muted-foreground">
                  比上周增加 12%
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">平均每日</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3.5 小时</div>
                <p className="text-xs text-muted-foreground">
                  比上周增加 8%
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">完成目标</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">87%</div>
                <p className="text-xs text-muted-foreground">
                  比上周增加 5%
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">学习效率</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">85%</div>
                <p className="text-xs text-muted-foreground">
                  比上周增加 3%
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>学习时间分布</CardTitle>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={subjectDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {subjectDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>学习效率趋势</CardTitle>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={efficiencyTrend}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="efficiency" stroke="#3b82f6" activeDot={{ r: 8 }} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="time" className="mt-0">
          <Card>
            <CardHeader>
              <CardTitle>每日学习时间</CardTitle>
            </CardHeader>
            <CardContent className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={studyTimeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="数学" fill="#3b82f6" />
                  <Bar dataKey="英语" fill="#10b981" />
                  <Bar dataKey="物理" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="subjects" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>学科时间分布</CardTitle>
              </CardHeader>
              <CardContent className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={subjectDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {subjectDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>学科详情</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {subjectDistribution.map((subject, index) => (
                    <div key={subject.name} className="flex items-center">
                      <div className="w-4 h-4 rounded-full mr-3" style={{ backgroundColor: COLORS[index] }}></div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <span className="font-medium">{subject.name}</span>
                          <span className="text-sm text-gray-500">{subject.value}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                          <div 
                            className="h-2 rounded-full" 
                            style={{ 
                              width: `${subject.value}%`, 
                              backgroundColor: COLORS[index] 
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="goals" className="mt-0">
          <Card>
            <CardHeader>
              <CardTitle>学习目标完成情况</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {goalCompletion.map((goal, index) => (
                  <div key={goal.subject} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">{goal.subject}</span>
                      <span className="text-sm text-gray-500">
                        {goal.completed}/{goal.total} 已完成
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full" 
                        style={{ 
                          width: `${(goal.completed / goal.total) * 100}%`, 
                          backgroundColor: COLORS[index] 
                        }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>完成率: {Math.round((goal.completed / goal.total) * 100)}%</span>
                      <span>剩余: {goal.total - goal.completed}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DataAnalytics;
