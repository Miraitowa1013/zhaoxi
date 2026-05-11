import React, { useState } from 'react';
import { BookOpen, Network, Search, Filter, Plus, Tag, FileText, Folder } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const KnowledgeOrganization = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  
  const knowledgeItems = [
    { 
      id: 1, 
      title: '微积分基础', 
      type: 'concept', 
      subject: '数学', 
      tags: ['导数', '积分', '极限'],
      connections: 5,
      lastUpdated: '2024-04-05'
    },
    { 
      id: 2, 
      title: '牛顿运动定律', 
      type: 'concept', 
      subject: '物理', 
      tags: ['力学', '加速度', '力'],
      connections: 3,
      lastUpdated: '2024-04-03'
    },
    { 
      id: 3, 
      title: '化学方程式配平', 
      type: 'method', 
      subject: '化学', 
      tags: ['化学反应', '配平', '摩尔'],
      connections: 2,
      lastUpdated: '2024-04-01'
    },
    { 
      id: 4, 
      title: '英语语法总结', 
      type: 'summary', 
      subject: '英语', 
      tags: ['语法', '时态', '从句'],
      connections: 7,
      lastUpdated: '2024-03-28'
    },
    { 
      id: 5, 
      title: '历史时间线', 
      type: 'timeline', 
      subject: '历史', 
      tags: ['古代史', '近代史', '重要事件'],
      connections: 4,
      lastUpdated: '2024-03-25'
    }
  ];
  
  const subjects = ['全部', '数学', '物理', '化学', '英语', '历史'];
  const types = [
    { id: 'all', label: '全部', icon: FileText },
    { id: 'concept', label: '概念', icon: BookOpen },
    { id: 'method', label: '方法', icon: Network },
    { id: 'summary', label: '总结', icon: FileText },
    { id: 'timeline', label: '时间线', icon: FileText }
  ];
  
  const filteredItems = knowledgeItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = activeTab === 'all' || item.type === activeTab;
    return matchesSearch && matchesType;
  });
  
  const getTypeIcon = (type) => {
    switch(type) {
      case 'concept': return <BookOpen className="h-4 w-4" />;
      case 'method': return <Network className="h-4 w-4" />;
      case 'summary': return <FileText className="h-4 w-4" />;
      case 'timeline': return <FileText className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };
  
  const getTypeColor = (type) => {
    switch(type) {
      case 'concept': return 'bg-blue-100 text-blue-800';
      case 'method': return 'bg-green-100 text-green-800';
      case 'summary': return 'bg-purple-100 text-purple-800';
      case 'timeline': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">知识组织</h2>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          新建知识点
        </Button>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="搜索知识点、标签..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-gray-500" />
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-5 mb-6">
          {types.map(type => (
            <TabsTrigger key={type.id} value={type.id} className="flex items-center">
              <type.icon className="mr-2 h-4 w-4" />
              {type.label}
            </TabsTrigger>
          ))}
        </TabsList>
        
        <TabsContent value={activeTab} className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <Card key={item.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center justify-between">
                      <span className="text-lg">{item.title}</span>
                      <span className={`text-xs px-2 py-1 rounded-full flex items-center ${getTypeColor(item.type)}`}>
                        {getTypeIcon(item.type)}
                        <span className="ml-1">{types.find(t => t.id === item.type)?.label}</span>
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-gray-600">
                        <Folder className="h-4 w-4 mr-2" />
                        <span>{item.subject}</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {item.tags.map((tag, index) => (
                          <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full flex items-center">
                            <Tag className="h-3 w-3 mr-1" />
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between pt-2 border-t">
                        <div className="flex items-center text-xs text-gray-500">
                          <Network className="h-3 w-3 mr-1" />
                          <span>{item.connections} 个关联</span>
                        </div>
                        <span className="text-xs text-gray-500">
                          更新于 {item.lastUpdated}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <Network className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">未找到相关知识点</h3>
                <p className="text-gray-500 mb-4">尝试调整搜索条件或创建新的知识点</p>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  新建知识点
                </Button>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default KnowledgeOrganization;
