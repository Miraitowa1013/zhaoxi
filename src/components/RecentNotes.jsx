import React from 'react';
import { Clock, MapPin, Tag, MoreHorizontal, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RecentNotes = () => {
  const navigate = useNavigate();
  
  const recentNotes = [
    {
      id: 1,
      title: '数学公式推导笔记',
      content: '今天学习了微积分的基本定理，重点掌握了导数和积分的关系...',
      time: '2小时前',
      subject: '数学',
      tags: ['微积分', '重要'],
      hasReminder: true
    },
    {
      id: 2,
      title: '英语单词记忆',
      content: '背诵了50个新单词，包括学术词汇和日常用语...',
      time: '昨天',
      subject: '英语',
      tags: ['词汇'],
      hasReminder: false
    },
    {
      id: 3,
      title: '物理实验报告',
      content: '完成了力学实验，记录了实验数据和结果分析...',
      time: '3天前',
      subject: '物理',
      tags: ['实验', '报告'],
      hasReminder: true
    }
  ];

  // 处理笔记点击事件
  const handleNoteClick = (note) => {
    // 导航到笔记详情页面
    navigate(`/notes/${note.id}`);
  };

  // 处理查看全部点击事件
  const handleViewAllClick = () => {
    // 导航到笔记列表页面
    navigate('/notes');
  };

  return (
    <div className="bg-white border border-gray-200 rounded-sm p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800 pixel-font">最近学习笔记</h2>
        <button 
          className="text-blue-600 hover:text-blue-800 text-sm cursor-pointer"
          onClick={handleViewAllClick}
        >
          查看全部
        </button>
      </div>
      
      <div className="space-y-3">
        {recentNotes.map((note) => (
          <div
            key={note.id}
            className="p-3 bg-gray-50 rounded-sm border border-gray-200 hover:shadow-sm transition-all duration-200 cursor-pointer"
            onClick={() => handleNoteClick(note)}
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-medium text-gray-800 text-sm flex-1">{note.title}</h3>
              <button 
                className="p-1 hover:bg-gray-200 rounded-sm"
                onClick={(e) => {
                  e.stopPropagation(); // 阻止事件冒泡
                  console.log('更多操作:', note.title);
                }}
              >
                <MoreHorizontal className="w-3 h-3 text-gray-400" />
              </button>
            </div>
            
            <p className="text-gray-600 text-xs mb-2 line-clamp-2">
              {note.content}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 text-xs text-gray-500">
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>{note.time}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <BookOpen className="w-3 h-3" />
                  <span>{note.subject}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {note.hasReminder && (
                  <div className="w-1.5 h-1.5 bg-orange-400 rounded-sm" />
                )}
                <div className="flex space-x-1">
                  {note.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-1.5 py-0.5 bg-blue-100 text-blue-600 text-xs rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentNotes;
