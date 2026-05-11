import React, { useState, useEffect } from 'react';
import { Clock, Play, Pause, Square, Calendar, BarChart3, Target, BookOpen, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const StudyTimeManagement = () => {
  const navigate = useNavigate();
  const [isStudying, setIsStudying] = useState(false);
  const [studyTime, setStudyTime] = useState(0); // 今日学习时间（秒）
  const [sessionTime, setSessionTime] = useState(0); // 当前学习会话时间（秒）
  const [pomodoroMode, setPomodoroMode] = useState(false);
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60); // 番茄钟时间（秒）
  const [breakTime, setBreakTime] = useState(5 * 60); // 休息时间（秒）
  const [isBreak, setIsBreak] = useState(false);
  const [weeklyGoal, setWeeklyGoal] = useState(20); // 每周学习目标（小时）
  const [weeklyProgress, setWeeklyProgress] = useState(12); // 本周已学习时间（小时）
  const [todayGoal, setTodayGoal] = useState(3); // 今日学习目标（小时）
  const [studySessions, setStudySessions] = useState([
    { id: 1, subject: '数学', duration: 45, date: '2024-04-05' },
    { id: 2, subject: '英语', duration: 30, date: '2024-04-05' },
    { id: 3, subject: '物理', duration: 60, date: '2024-04-04' },
  ]);

  // 格式化时间显示
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}小时${minutes}分钟`;
    } else if (minutes > 0) {
      return `${minutes}分钟${secs}秒`;
    } else {
      return `${secs}秒`;
    }
  };

  // 开始/暂停学习
  const toggleStudy = () => {
    setIsStudying(!isStudying);
    if (!isStudying) {
      toast.success('开始学习', {
        description: '开始计时，专注学习吧！',
        duration: 2000,
      });
    } else {
      toast.info('暂停学习', {
        description: '学习已暂停，点击继续学习',
        duration: 2000,
      });
    }
  };

  // 停止学习
  const stopStudy = () => {
    if (sessionTime > 0) {
      // 保存学习会话
      const newSession = {
        id: Date.now(),
        subject: '未分类',
        duration: Math.floor(sessionTime / 60),
        date: new Date().toISOString().split('T')[0]
      };
      setStudySessions([newSession, ...studySessions]);
      
      toast.success('学习会话已保存', {
        description: `本次学习时长: ${formatTime(sessionTime)}`,
        duration: 3000,
      });
    }
    
    setIsStudying(false);
    setSessionTime(0);
  };

  // 切换番茄钟模式
  const togglePomodoro = () => {
    setPomodoroMode(!pomodoroMode);
    if (!pomodoroMode) {
      setPomodoroTime(25 * 60);
      setBreakTime(5 * 60);
      setIsBreak(false);
      toast.success('番茄钟模式已开启', {
        description: '25分钟专注学习，5分钟休息',
        duration: 3000,
      });
    } else {
      toast.info('番茄钟模式已关闭', {
        duration: 2000,
      });
    }
  };

  // 番茄钟完成
  const completePomodoro = () => {
    if (isBreak) {
      // 休息结束，开始新的学习周期
      setIsBreak(false);
      setPomodoroTime(25 * 60);
      toast.success('休息结束', {
        description: '开始新的25分钟学习周期',
        duration: 3000,
      });
    } else {
      // 学习周期结束，开始休息
      setIsBreak(true);
      setBreakTime(5 * 60);
      toast.success('学习周期完成', {
        description: '休息5分钟，然后继续学习',
        duration: 3000,
      });
    }
  };

  // 更新学习时间
  useEffect(() => {
    let interval;
    if (isStudying) {
      interval = setInterval(() => {
        setStudyTime(prev => prev + 1);
        setSessionTime(prev => prev + 1);
        
        // 番茄钟逻辑
        if (pomodoroMode) {
          if (isBreak) {
            setBreakTime(prev => {
              if (prev <= 1) {
                completePomodoro();
                return 5 * 60;
              }
              return prev - 1;
            });
          } else {
            setPomodoroTime(prev => {
              if (prev <= 1) {
                completePomodoro();
                return 25 * 60;
              }
              return prev - 1;
            });
          }
        }
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isStudying, pomodoroMode, isBreak]);

  // 计算今日学习进度
  const todayProgress = Math.min((studyTime / 3600) / todayGoal * 100, 100);
  
  // 计算本周学习进度
  const weeklyProgressPercent = Math.min(weeklyProgress / weeklyGoal * 100, 100);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">学习时间管理</h1>
            <p className="text-gray-600">追踪学习时间，提高学习效率</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧列 - 时间追踪 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 学习计时器 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="mr-2 h-5 w-5" />
                  学习计时器
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <div className="text-5xl font-bold text-blue-600 mb-4">
                    {formatTime(sessionTime)}
                  </div>
                  <div className="text-gray-500 mb-6">
                    今日已学习: {formatTime(studyTime)}
                  </div>
                  
                  <div className="flex justify-center space-x-4">
                    <Button 
                      onClick={toggleStudy}
                      size="lg"
                      className={isStudying ? "bg-yellow-500 hover:bg-yellow-600" : "bg-green-500 hover:bg-green-600"}
                    >
                      {isStudying ? (
                        <>
                          <Pause className="mr-2 h-5 w-5" />
                          暂停
                        </>
                      ) : (
                        <>
                          <Play className="mr-2 h-5 w-5" />
                          开始学习
                        </>
                      )}
                    </Button>
                    
                    <Button 
                      onClick={stopStudy}
                      variant="outline"
                      size="lg"
                      disabled={sessionTime === 0}
                    >
                      <Square className="mr-2 h-5 w-5" />
                      停止
                    </Button>
                  </div>
                  
                  <div className="mt-6">
                    <Button 
                      onClick={togglePomodoro}
                      variant={pomodoroMode ? "default" : "outline"}
                      className="w-full"
                    >
                      {pomodoroMode ? "关闭番茄钟模式" : "开启番茄钟模式"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* 番茄钟显示 */}
            {pomodoroMode && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="mr-2 h-5 w-5" />
                    番茄钟
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-4">
                    <div className="text-4xl font-bold mb-2">
                      {isBreak ? (
                        <span className="text-green-600">休息时间</span>
                      ) : (
                        <span className="text-red-600">专注时间</span>
                      )}
                    </div>
                    <div className="text-5xl font-bold mb-4">
                      {Math.floor((isBreak ? breakTime : pomodoroTime) / 60)}:
                      {String((isBreak ? breakTime : pomodoroTime) % 60).padStart(2, '0')}
                    </div>
                    <Progress 
                      value={isBreak 
                        ? ((5 * 60 - breakTime) / (5 * 60)) * 100 
                        : ((25 * 60 - pomodoroTime) / (25 * 60)) * 100
                      } 
                      className="h-2"
                    />
                  </div>
                </CardContent>
              </Card>
            )}
            
            {/* 学习会话历史 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="mr-2 h-5 w-5" />
                  最近学习会话
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {studySessions.length > 0 ? (
                    studySessions.map(session => (
                      <div key={session.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <div className="font-medium">{session.subject}</div>
                          <div className="text-sm text-gray-500">{session.date}</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">{session.duration} 分钟</div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      暂无学习记录
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* 右侧列 - 统计信息 */}
          <div className="space-y-6">
            {/* 今日目标 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="mr-2 h-5 w-5" />
                  今日目标
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">学习时间</span>
                      <span className="text-sm font-medium">
                        {(studyTime / 3600).toFixed(1)}h / {todayGoal}h
                      </span>
                    </div>
                    <Progress value={todayProgress} className="h-2" />
                  </div>
                  
                  <div className="pt-4 border-t">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600">
                        {Math.round(todayProgress)}%
                      </div>
                      <div className="text-sm text-gray-500">目标完成度</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* 本周目标 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  本周目标
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">学习时间</span>
                      <span className="text-sm font-medium">
                        {weeklyProgress}h / {weeklyGoal}h
                      </span>
                    </div>
                    <Progress value={weeklyProgressPercent} className="h-2" />
                  </div>
                  
                  <div className="pt-4 border-t">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-600">
                        {Math.round(weeklyProgressPercent)}%
                      </div>
                      <div className="text-sm text-gray-500">目标完成度</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* 学习统计 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="mr-2 h-5 w-5" />
                  学习统计
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">总学习时间</span>
                    <span className="font-medium">156 小时</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">平均每日</span>
                    <span className="font-medium">2.8 小时</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">连续学习</span>
                    <span className="font-medium">12 天</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">完成番茄钟</span>
                    <span className="font-medium">89 个</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyTimeManagement;
