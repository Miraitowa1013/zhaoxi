import React, { useState } from 'react';
import WelcomeCard from '../components/WelcomeCard.jsx';
import QuickActions from '../components/QuickActions.jsx';
import MoodTracker from '../components/MoodTracker.jsx';
import RecentNotes from '../components/RecentNotes.jsx';
import HabitTracker from '../components/HabitTracker.jsx';
import RandomWalk from '../components/RandomWalk.jsx';
import TodayOverview from '../components/TodayOverview.jsx';
import IntelligentTutoring from '../components/IntelligentTutoring.jsx';
import KnowledgeOrganization from '../components/KnowledgeOrganization.jsx';
import ResourceManagement from '../components/ResourceManagement.jsx';
import CollaborationTools from '../components/CollaborationTools.jsx';
import DataAnalytics from '../components/DataAnalytics.jsx';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const Index = () => {
  const [currentMood, setCurrentMood] = useState(7);
  const [activeFeature, setActiveFeature] = useState(null);
  const [featureStates, setFeatureStates] = useState({
    tutoring: { active: false, count: 0 },
    organization: { active: false, count: 0 },
    qa: { active: false, count: 0 },
    tracking: { active: false, count: 0 },
    resource: { active: false, count: 0 },
    collaboration: { active: false, count: 0 },
    analytics: { active: false, count: 0 }
  });
  const [showFeatureView, setShowFeatureView] = useState(null);
  const navigate = useNavigate();

  // 处理功能卡片点击
  const handleFeatureClick = (feature) => {
    // 设置激活状态以提供视觉反馈
    setActiveFeature(feature);
    
    // 更新功能使用次数
    setFeatureStates(prev => ({
      ...prev,
      [feature]: {
        active: true,
        count: prev[feature].count + 1
      }
    }));
    
    // 根据功能类型进行不同的处理
    switch(feature) {
      case 'tutoring':
        // 显示智能辅导功能
        setShowFeatureView('tutoring');
        break;
      case 'organization':
        // 显示知识组织功能
        setShowFeatureView('organization');
        break;
      case 'qa':
        // 导航到AI问答页面
        navigate('/ai-qa');
        break;
      case 'tracking':
        // 显示进度追踪功能提示
        toast.success('进度追踪功能已启动', {
          description: '学习进度可视化追踪',
          duration: 3000,
        });
        break;
      case 'resource':
        // 显示资源管理功能
        setShowFeatureView('resource');
        break;
      case 'collaboration':
        // 显示协作工具功能
        setShowFeatureView('collaboration');
        break;
      case 'analytics':
        // 显示数据分析功能
        setShowFeatureView('analytics');
        break;
      default:
        toast.error('未知功能', {
          description: `功能 ${feature} 尚未实现`,
          duration: 3000,
        });
    }
    
    // 重置激活状态
    setTimeout(() => {
      setActiveFeature(null);
      setFeatureStates(prev => ({
        ...prev,
        [feature]: {
          ...prev[feature],
          active: false
        }
      }));
    }, 500);
  };

  // 渲染功能视图
  const renderFeatureView = () => {
    switch(showFeatureView) {
      case 'tutoring':
        return <IntelligentTutoring />;
      case 'organization':
        return <KnowledgeOrganization />;
      case 'resource':
        return <ResourceManagement />;
      case 'collaboration':
        return <CollaborationTools />;
      case 'analytics':
        return <DataAnalytics />;
      default:
        return null;
    }
  };

  // 如果正在查看特定功能，显示该功能的界面
  if (showFeatureView) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center mb-6">
            <button 
              onClick={() => setShowFeatureView(null)}
              className="mr-4 px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-md text-sm"
            >
              ← 返回首页
            </button>
            <h1 className="text-2xl font-bold text-gray-800">
              {showFeatureView === 'tutoring' && '智能辅导'}
              {showFeatureView === 'organization' && '知识组织'}
              {showFeatureView === 'resource' && '资源管理'}
              {showFeatureView === 'collaboration' && '协作工具'}
              {showFeatureView === 'analytics' && '数据分析'}
            </h1>
          </div>
          {renderFeatureView()}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* 首页功能展示区 */}
        <div className="mb-8">
          {/* 顶部标题 */}
          <h1 className="text-2xl font-bold text-gray-800 mb-6 pixel-font">LEARNING ASSISTANT FEATURES.</h1>
          
          {/* 中部功能模块 - 左右分栏布局 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div 
              className={`bg-white border rounded-sm p-6 shadow-sm cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                activeFeature === 'tutoring' 
                  ? 'border-blue-500 bg-blue-50 scale-105' 
                  : 'border-gray-200 hover:border-blue-300'
              }`}
              onClick={() => handleFeatureClick('tutoring')}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold text-gray-800 mb-3 pixel-font">INTELLIGENT TUTORING</h2>
                  <p className="text-gray-600 text-sm">AI智能辅导，个性化学习路径推荐</p>
                </div>
                {featureStates.tutoring.count > 0 && (
                  <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                    已使用 {featureStates.tutoring.count} 次
                  </span>
                )}
              </div>
            </div>
            <div 
              className={`bg-white border rounded-sm p-6 shadow-sm cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                activeFeature === 'organization' 
                  ? 'border-blue-500 bg-blue-50 scale-105' 
                  : 'border-gray-200 hover:border-blue-300'
              }`}
              onClick={() => handleFeatureClick('organization')}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold text-gray-800 mb-3 pixel-font">KNOWLEDGE ORGANIZATION</h2>
                  <p className="text-gray-600 text-sm">知识图谱构建，系统化学习管理</p>
                </div>
                {featureStates.organization.count > 0 && (
                  <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                    已使用 {featureStates.organization.count} 次
                  </span>
                )}
              </div>
            </div>
          </div>
          
          {/* 核心能力模块 - 网格排列 */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4 pixel-font">CORE CAPABILITIES.</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                { id: 'qa', title: 'AI QUESTION ANSWERING', desc: '智能问答，即时解惑' },
                { id: 'tracking', title: 'PROGRESS TRACKING', desc: '学习进度可视化追踪' },
                { id: 'resource', title: 'RESOURCE MANAGEMENT', desc: '学习资源统一管理' },
                { id: 'collaboration', title: 'COLLABORATION TOOLS', desc: '协作学习，知识共享' },
                { id: 'analytics', title: 'DATA ANALYTICS', desc: '学习数据分析报告' }
              ].map((capability) => (
                <div 
                  key={capability.id}
                  className={`bg-white border rounded-sm p-4 shadow-sm cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                    activeFeature === capability.id 
                      ? 'border-blue-500 bg-blue-50 scale-105' 
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                  onClick={() => handleFeatureClick(capability.id)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-800 text-sm mb-2">{capability.title}</h3>
                      <p className="text-xs text-gray-600">{capability.desc}</p>
                    </div>
                    {featureStates[capability.id].count > 0 && (
                      <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                        已使用 {featureStates[capability.id].count} 次
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* 学习数据展示区 */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 pixel-font">ENHANCE YOUR LEARNING.</h2>
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 rounded-sm p-6 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">87%</div>
                  <div className="text-sm text-gray-600">学习完成率</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-600 mb-2">156</div>
                  <div className="text-sm text-gray-600">知识点掌握</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-teal-600 mb-2">24h</div>
                  <div className="text-sm text-gray-600">本周学习时长</div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  硅基流动 DeepSeek-V3.2 已接入
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* 欢迎卡片 */}
        <WelcomeCard />
        
        {/* 今日概览 */}
        <div className="mt-6">
          <TodayOverview />
        </div>
        
        {/* 主要内容区域 */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧列 */}
          <div className="lg:col-span-2 space-y-6">
            <QuickActions />
            <RecentNotes />
          </div>
          
          {/* 右侧列 */}
          <div className="space-y-6">
            <MoodTracker currentMood={currentMood} setCurrentMood={setCurrentMood} />
            <HabitTracker />
            <RandomWalk />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
