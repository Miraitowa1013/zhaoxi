import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageCircle, Clock, BookOpen, Lightbulb, ArrowLeft, Trash2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { siliconflowApi } from '../services/apiService';

const AIQA = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { id: 1, text: '你好！我是你的AI学习助手，已接入硅基流动 DeepSeek-V3.2 模型，有什么问题可以问我哦～', sender: 'ai', timestamp: new Date() }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversations, setConversations] = useState([
    { id: 1, title: '数学问题解答', lastMessage: '如何解一元二次方程？', timestamp: new Date(Date.now() - 86400000) },
    { id: 2, title: '英语学习', lastMessage: '如何提高英语口语？', timestamp: new Date(Date.now() - 172800000) },
    { id: 3, title: '物理概念', lastMessage: '什么是牛顿第一定律？', timestamp: new Date(Date.now() - 259200000) }
  ]);
  const [activeConversation, setActiveConversation] = useState(null);
  const messagesEndRef = useRef(null);

  // 自动滚动到最新消息
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // 格式化AI回复，将内容分段并添加序号
  const formatAIResponse = (text) => {
    // 检查是否已经有序号格式
    if (/^\d+\./.test(text.trim())) {
      return text;
    }
    
    // 按句子分割
    const sentences = text.split(/(?<=[。！？；\n])/);
    let formattedText = '';
    let pointCount = 1;
    
    sentences.forEach(sentence => {
      sentence = sentence.trim();
      if (sentence) {
        // 如果句子包含多个要点，进一步分割
        if (sentence.includes('；') || sentence.includes(';')) {
          const subSentences = sentence.split(/[；;]/);
          subSentences.forEach(subSentence => {
            subSentence = subSentence.trim();
            if (subSentence) {
              formattedText += `${pointCount}. ${subSentence}\n`;
              pointCount++;
            }
          });
        } else {
          formattedText += `${pointCount}. ${sentence}\n`;
          pointCount++;
        }
      }
    });
    
    return formattedText.trim();
  };

  // 发送消息
  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // 调用硅基流动API获取回复
      const response = await siliconflowApi.chatCompletion([
        {
          role: 'system',
          content: '你是一个专业的学习助手，擅长解答各种学科问题，帮助学生提高学习效率。请用简洁明了的方式回答问题，并提供实用的学习建议。回答时请使用数字序号(1. 2. 3.)分行列出要点，每个要点一行。'
        },
        ...messages.map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'assistant',
          content: msg.text
        })),
        {
          role: 'user',
          content: inputValue
        }
      ]);

      if (response && response.choices && response.choices.length > 0) {
        // 格式化AI回复
        const formattedResponse = formatAIResponse(response.choices[0].message.content);
        
        const aiResponse = {
          id: Date.now() + 1,
          text: formattedResponse,
          sender: 'ai',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiResponse]);
      } else {
        throw new Error('API返回格式不正确');
      }
    } catch (error) {
      console.error('AI回复错误:', error);
      toast.error('获取AI回复失败', {
        description: error.message || '请检查网络连接或API配置',
        duration: 3000,
      });
      
      // 模拟回复作为备用
      const fallbackResponse = {
        id: Date.now() + 1,
        text: '1. 抱歉，我暂时无法连接到AI服务。\n2. 请检查您的网络连接或API配置。\n3. 这是一个模拟回复，实际使用时请确保硅基流动API密钥已正确配置。',
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, fallbackResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  // 创建新对话
  const createNewConversation = () => {
    const newConv = {
      id: Date.now(),
      title: '新对话',
      lastMessage: '',
      timestamp: new Date()
    };
    setConversations(prev => [newConv, ...prev]);
    setActiveConversation(newConv.id);
    setMessages([
      { id: 1, text: '你好！我是你的AI学习助手，已接入硅基流动 DeepSeek-V3.2 模型，有什么问题可以问我哦～', sender: 'ai', timestamp: new Date() }
    ]);
    toast.success('新对话已创建');
  };

  // 删除对话
  const deleteConversation = (id) => {
    if (conversations.length <= 1) {
      toast.error('至少需要保留一个对话');
      return;
    }
    
    setConversations(prev => prev.filter(conv => conv.id !== id));
    if (activeConversation === id) {
      setActiveConversation(conversations[0].id);
      // 重置消息
      setMessages([
        { id: 1, text: '你好！我是你的AI学习助手，已接入硅基流动 DeepSeek-V3.2 模型，有什么问题可以问我哦～', sender: 'ai', timestamp: new Date() }
      ]);
    }
    toast.info('对话已删除');
  };

  // 选择对话
  const selectConversation = (id) => {
    setActiveConversation(id);
    // 在实际应用中，这里会加载对应对话的消息历史
    toast.info('对话已切换');
  };

  // 格式化时间
  const formatTime = (date) => {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return '刚刚';
    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    return `${days}天前`;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">AI智能问答</h1>
            <p className="text-gray-600">与AI助手对话，获取学习帮助</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* 左侧对话列表 */}
          <div className="lg:col-span-1">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    对话历史
                  </span>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={createNewConversation}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[calc(100vh-250px)]">
                  <div className="space-y-1 p-2">
                    {conversations.map(conv => (
                      <div 
                        key={conv.id}
                        className={`flex items-center justify-between p-3 rounded-lg cursor-pointer hover:bg-gray-100 ${
                          activeConversation === conv.id ? 'bg-blue-50 border border-blue-200' : ''
                        }`}
                        onClick={() => selectConversation(conv.id)}
                      >
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm truncate">{conv.title}</div>
                          <div className="text-xs text-gray-500 truncate">{conv.lastMessage || '新对话'}</div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-400">{formatTime(conv.timestamp)}</span>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-6 w-6 p-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteConversation(conv.id);
                            }}
                          >
                            <Trash2 className="h-3 w-3 text-gray-400 hover:text-red-500" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* 右侧聊天区域 */}
          <div className="lg:col-span-3">
            <Card className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lightbulb className="mr-2 h-5 w-5" />
                  AI学习助手
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col p-0">
                {/* 消息区域 */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {messages.map(message => (
                      <div 
                        key={message.id}
                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div 
                          className={`max-w-[80%] rounded-lg p-3 ${
                            message.sender === 'user' 
                              ? 'bg-blue-500 text-white' 
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          <p className="text-sm whitespace-pre-line">{message.text}</p>
                          <p className={`text-xs mt-1 ${
                            message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                          }`}>
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-gray-100 text-gray-800 rounded-lg p-3">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* 输入区域 */}
                <div className="border-t p-4">
                  <div className="flex space-x-2">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="输入你的问题..."
                      className="flex-1"
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      disabled={isLoading}
                    />
                    <Button 
                      onClick={handleSendMessage}
                      disabled={isLoading || !inputValue.trim()}
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setInputValue('如何高效学习数学？')}
                    >
                      如何高效学习数学？
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setInputValue('英语语法怎么学？')}
                    >
                      英语语法怎么学？
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setInputValue('物理公式记忆技巧')}
                    >
                      物理公式记忆技巧
                    </Button>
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

export default AIQA;
