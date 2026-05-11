import React, { useState } from 'react';
import { FileText, Video, Image, Download, Search, Filter, Plus, Folder, Star, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const ResourceManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  
  const resources = [
    { 
      id: 1, 
      title: '高等数学教材', 
      type: 'document', 
      subject: '数学', 
      size: '12.5 MB',
      favorite: true,
      dateAdded: '2024-04-05',
      url: '#'
    },
    { 
      id: 2, 
      title: '物理实验视频', 
      type: 'video', 
      subject: '物理', 
      size: '128 MB',
      favorite: false,
      dateAdded: '2024-04-03',
      url: '#'
    },
    { 
      id: 3, 
      title: '化学元素周期表', 
      type: 'image', 
      subject: '化学', 
      size: '2.3 MB',
      favorite: true,
      dateAdded: '2024-04-01',
      url: '#'
    },
    { 
      id: 4, 
      title: '英语语法总结', 
      type: 'document', 
      subject: '英语', 
      size: '5.7 MB',
      favorite: false,
      dateAdded: '2024-03-28',
      url: '#'
    },
    { 
      id: 5, 
      title: '历史时间线图表', 
      type: 'image', 
      subject: '历史', 
      size: '1.8 MB',
      favorite: true,
      dateAdded: '2024-03-25',
      url: '#'
    },
    { 
      id: 6, 
      title: '英语口语练习音频', 
      type: 'audio', 
      subject: '英语', 
      size: '45 MB',
      favorite: false,
      dateAdded: '2024-03-20',
      url: '#'
    }
  ];
  
  const subjects = ['全部', '数学', '物理', '化学', '英语', '历史'];
  const types = [
    { id: 'all', label: '全部', icon: FileText },
    { id: 'document', label: '文档', icon: FileText },
    { id: 'video', label: '视频', icon: Video },
    { id: 'image', label: '图片', icon: Image },
    { id: 'audio', label: '音频', icon: FileText }
  ];
  
  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = activeTab === 'all' || resource.type === activeTab;
    return matchesSearch && matchesType;
  });
  
  const getTypeIcon = (type) => {
    switch(type) {
      case 'document': return <FileText className="h-5 w-5 text-blue-500" />;
      case 'video': return <Video className="h-5 w-5 text-red-500" />;
      case 'image': return <Image className="h-5 w-5 text-green-500" />;
      case 'audio': return <FileText className="h-5 w-5 text-purple-500" />;
      default: return <FileText className="h-5 w-5 text-gray-500" />;
    }
  };
  
  const toggleFavorite = (id) => {
    // 在实际应用中，这里会更新资源的状态
    console.log(`Toggle favorite for resource ${id}`);
  };
  
  const deleteResource = (id) => {
    // 在实际应用中，这里会删除资源
    console.log(`Delete resource ${id}`);
  };
  
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">资源管理</h2>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          上传资源
        </Button>
      </div>
      
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="搜索资源..."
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
            {filteredResources.length > 0 ? (
              filteredResources.map(resource => (
                <Card key={resource.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <CardTitle className="flex items-center justify-between">
                      <span className="text-lg truncate">{resource.title}</span>
                      <div className="flex items-center space-x-1">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => toggleFavorite(resource.id)}
                        >
                          <Star className={`h-4 w-4 ${resource.favorite ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400'}`} />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => deleteResource(resource.id)}
                        >
                          <Trash2 className="h-4 w-4 text-gray-400 hover:text-red-500" />
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        {getTypeIcon(resource.type)}
                        <span className="ml-2 text-sm text-gray-600">{resource.subject}</span>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">大小: {resource.size}</span>
                        <span className="text-gray-500">添加于 {resource.dateAdded}</span>
                      </div>
                      
                      <div className="flex space-x-2 pt-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Download className="mr-2 h-4 w-4" />
                          下载
                        </Button>
                        <Button size="sm" className="flex-1">
                          查看
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <Folder className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">未找到相关资源</h3>
                <p className="text-gray-500 mb-4">尝试调整搜索条件或上传新的资源</p>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  上传资源
                </Button>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ResourceManagement;
