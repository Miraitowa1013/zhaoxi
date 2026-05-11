import React, { useState } from 'react';
import { Users, MessageSquare, Share2, Calendar, FileText, Plus, Search, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const CollaborationTools = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('groups');
  
  const studyGroups = [
    { 
      id: 1, 
      name: '高等数学学习小组', 
      members: 12, 
      subject: '数学',
      lastActivity: '2小时前',
      description: '一起学习高等数学，分享学习心得和解题技巧'
    },
    { 
      id: 2, 
      name: '英语口语练习', 
      members: 8, 
      subject: '英语',
      lastActivity: '1天前',
      description: '每日英语口语练习，提高口语表达能力'
    },
    { 
      id: 3, 
      name: '物理实验讨论', 
      members: 6, 
      subject: '物理',
      lastActivity: '3天前',
      description: '讨论物理实验现象，分析实验数据'
    }
  ];
  
  const sharedNotes = [
    { 
      id: 1, 
      title: '微积分重点总结', 
      author: '张三', 
      subject: '数学',
      sharedWith: 5,
      lastUpdated: '2024-04-05',
      preview: '本文档总结了微积分的核心概念和重要公式...'
    },
    { 
      id: 2, 
      title: '英语语法要点', 
      author: '李四', 
      subject: '英语',
      sharedWith: 3,
      lastUpdated: '2024-04-03',
      preview: '整理了英语语法中的常见错误和注意事项...'
    },
    { 
      id: 3, 
      title: '化学实验报告模板', 
      author: '王五', 
      subject: '化学',
      sharedWith: 7,
      lastUpdated: '2024-04-01',
      preview: '标准化的化学实验报告模板，包含所有必要部分...'
    }
  ];
  
  const upcomingEvents = [
    { 
      id: 1, 
      title: '数学学习小组讨论', 
      date: '2024-04-07',
      time: '19:00',
      participants: 8,
      subject: '数学'
    },
    { 
      id: 2, 
      title: '英语口语练习', 
      date: '2024-04-08',
      time: '20:30',
      participants: 5,
      subject: '英语'
    },
    { 
      id: 3, 
      title: '物理实验分析', 
      date: '2024-04-10',
      time: '18:00',
      participants: 6,
      subject: '物理'
    }
  ];
  
  const filteredGroups = studyGroups.filter(group => 
    group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    group.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const filteredNotes = sharedNotes.filter(note => 
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const filteredEvents = upcomingEvents.filter(event => 
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">协作工具</h2>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          创建协作
        </Button>
      </div>
      
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="搜索学习小组、共享笔记或活动..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 mb-6">
          <TabsTrigger value="groups" className="flex items-center">
            <Users className="mr-2 h-4 w-4" />
            学习小组
          </TabsTrigger>
          <TabsTrigger value="notes" className="flex items-center">
            <FileText className="mr-2 h-4 w-4" />
            共享笔记
          </TabsTrigger>
          <TabsTrigger value="events" className="flex items-center">
            <Calendar className="mr-2 h-4 w-4" />
            活动安排
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="groups" className="mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredGroups.length > 0 ? (
              filteredGroups.map(group => (
                <Card key={group.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{group.name}</span>
                      <span className="text-sm font-normal text-gray-500">{group.subject}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">{group.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="text-sm text-gray-600">{group.members} 名成员</span>
                      </div>
                      <span className="text-sm text-gray-500">活跃于 {group.lastActivity}</span>
                    </div>
                    <div className="flex space-x-2 mt-4">
                      <Button className="flex-1">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        加入讨论
                      </Button>
                      <Button variant="outline" size="icon">
                        <Share2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">未找到学习小组</h3>
                <p className="text-gray-500 mb-4">尝试调整搜索条件或创建新的学习小组</p>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  创建学习小组
                </Button>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="notes" className="mt-0">
          <div className="grid grid-cols-1 gap-6">
            {filteredNotes.length > 0 ? (
              filteredNotes.map(note => (
                <Card key={note.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{note.title}</span>
                      <span className="text-sm font-normal text-gray-500">{note.subject}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center mb-3">
                      <Avatar className="h-8 w-8 mr-2">
                        <AvatarFallback>{note.author.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{note.author}</p>
                        <p className="text-xs text-gray-500">更新于 {note.lastUpdated}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-4">{note.preview}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Share2 className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="text-sm text-gray-600">与 {note.sharedWith} 人共享</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          查看
                        </Button>
                        <Button size="sm">
                          评论
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">未找到共享笔记</h3>
                <p className="text-gray-500 mb-4">尝试调整搜索条件或创建新的共享笔记</p>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  创建共享笔记
                </Button>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="events" className="mt-0">
          <div className="grid grid-cols-1 gap-6">
            {filteredEvents.length > 0 ? (
              filteredEvents.map(event => (
                <Card key={event.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{event.title}</span>
                      <span className="text-sm font-normal text-gray-500">{event.subject}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center mb-4">
                      <Calendar className="h-5 w-5 text-gray-500 mr-2" />
                      <span className="text-sm text-gray-600">
                        {event.date} • {event.time}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Users className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="text-sm text-gray-600">{event.participants} 人参与</span>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          详情
                        </Button>
                        <Button size="sm">
                          参加
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="text-center py-12">
                <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">未找到活动安排</h3>
                <p className="text-gray-500 mb-4">尝试调整搜索条件或创建新的活动</p>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  创建活动
                </Button>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CollaborationTools;
