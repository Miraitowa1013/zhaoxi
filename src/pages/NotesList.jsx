import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, Plus, ArrowLeft, BookOpen, Clock, Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const NotesList = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('全部');
  
  // 模拟学习笔记数据
  const notes = [
    {
      id: 1,
      title: '数学公式推导笔记',
      content: '今天学习了微积分的基本定理，重点掌握了导数和积分的关系。通过大量的练习题，我逐渐理解了如何应用这些公式来解决实际问题。特别是在求解极限问题时，洛必达法则的应用让我受益匪浅。',
      time: '2小时前',
      subject: '数学',
      tags: ['微积分', '重要'],
      hasReminder: true
    },
    {
      id: 2,
      title: '英语单词记忆',
      content: '背诵了50个新单词，包括学术词汇和日常用语。通过词根词缀法记忆单词，效率提高了不少。特别是一些常见的词根如"spect"表示"看"，"port"表示"携带"，这些词根帮助我快速理解和记忆了大量单词。',
      time: '昨天',
      subject: '英语',
      tags: ['词汇'],
      hasReminder: false
    },
    {
      id: 3,
      title: '物理实验报告',
      content: '完成了力学实验，记录了实验数据和结果分析。通过实验，我验证了牛顿第二定律的正确性，并学会了如何减小实验误差。实验中使用了光电门测量速度，通过多次测量取平均值的方法提高了数据的准确性。',
      time: '3天前',
      subject: '物理',
      tags: ['实验', '报告'],
      hasReminder: true
    },
    {
      id: 4,
      title: '化学方程式配平',
      content: '学习了化学方程式的配平方法，特别是氧化还原反应的配平技巧。通过电子转移法，我能够快速准确地配平复杂的化学方程式。这对于理解化学反应的本质和计算反应物与生成物的量非常有帮助。',
      time: '1周前',
      subject: '化学',
      tags: ['化学反应', '配平'],
      hasReminder: false
    },
    {
      id: 5,
      title: '历史时间线整理',
      content: '整理了中国近代史的重要事件时间线，从鸦片战争到新中国成立。通过时间线的梳理，我对历史事件的发展脉络有了更清晰的认识。特别是各个历史时期的社会背景和重大事件的影响，让我对历史有了更深刻的理解。',
      time: '2周前',
      subject: '历史',
      tags: ['时间线', '重要'],
      hasReminder: true
    }
  ];

  const subjects = ['全部', '数学', '英语', '物理', '化学', '历史'];

  // 过滤笔记
  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSubject = selectedSubject === '全部' || note.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  // 处理笔记点击
  const handleNoteClick = (note) => {
    // 在实际应用中，这里可以导航到笔记详情页面
    toast.info('查看笔记详情', {
      description: note.title,
      duration: 2000,
    });
  };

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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">学习笔记</h1>
            <p className="text-gray-600">查看和管理你的所有学习笔记</p>
          </div>
        </div>

        {/* 搜索和过滤 */}
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="搜索笔记标题、内容或标签..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select 
              className="border border-gray-300 rounded-md px-3 py-2 text-sm"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
            >
              {subjects.map(subject => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
          </div>
        </div>

        {/* 笔记列表 */}
        <div className="space-y-4">
          {filteredNotes.length > 0 ? (
            filteredNotes.map(note => (
              <Card 
                key={note.id} 
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => handleNoteClick(note)}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center justify-between">
                    <span className="text-lg">{note.title}</span>
                    <Badge variant={note.hasReminder ? "default" : "secondary"}>
                      {note.subject}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {note.content}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{note.time}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <BookOpen className="w-4 h-4" />
                        <span>{note.subject}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {note.hasReminder && (
                        <div className="w-2 h-2 bg-orange-400 rounded-full" />
                      )}
                      <div className="flex space-x-1">
                        {note.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="flex items-center">
                            <Tag className="w-3 h-3 mr-1" />
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-12">
              <BookOpen className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">未找到相关笔记</h3>
              <p className="text-gray-500 mb-4">尝试调整搜索条件或创建新的笔记</p>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                新建笔记
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotesList;
