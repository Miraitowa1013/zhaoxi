import { useNavigate } from 'react-router-dom';
import { siliconflowApi, deepseekApi } from '../services/apiService';
import { toast } from 'sonner';
import { Headphones, Brain, MicOff, Timer, Mic, BookOpen, Calendar, FileText, Square, Plus, Clock } from 'lucide-react';
import React, { useRef, useState } from 'react';
const QuickActions = () => {
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [activeAction, setActiveAction] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState('');
  const [recordingTime, setRecordingTime] = useState(0);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcribedText, setTranscribedText] = useState('');
  const [keepRecording, setKeepRecording] = useState(false);
  const navigate = useNavigate();
  
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const timerRef = useRef(null);
  const recognitionRef = useRef(null);

  // 重新设计的图标和分类
  const triggerActions = [
    { 
      id: 'note',
      icon: FileText, 
      label: '新建学习笔记', 
      color: 'bg-blue-100 text-blue-600',
      description: '拖拽到画布'
    },
    { 
      id: 'voice',
      icon: Headphones, 
      label: '语音学习记录', 
      color: 'bg-blue-100 text-blue-600',
      description: '拖拽到画布'
    }
  ];

  const operationActions = [
    { 
      id: 'plan',
      icon: Calendar, 
      label: '学习计划制定', 
      color: 'bg-green-100 text-green-600',
      description: '拖拽到画布'
    },
    { 
      id: 'time',
      icon: Timer, 
      label: '学习时间管理', 
      color: 'bg-green-100 text-green-600',
      description: '拖拽到画布'
    }
  ];

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };
      
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const url = URL.createObjectURL(audioBlob);
        setAudioURL(url);
        
        stream.getTracks().forEach(track => track.stop());
      };
      
      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
      toast.success('语音录制已开始', {
        description: '正在录制您的语音学习内容...',
        duration: 3000,
      });
    } catch (error) {
      console.error('无法访问麦克风:', error);
      toast.error('无法访问麦克风', {
        description: '请确保已授予麦克风权限',
        duration: 3000,
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      
      toast.success('语音录制已停止', {
        description: `录制时长: ${recordingTime}秒`,
        duration: 3000,
      });
    }
  };

  const handleActionClick = (action) => {
    setActiveAction(action.id);
    action.action();
    setTimeout(() => setActiveAction(null), 200);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTranscription = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      toast.error('语音识别不支持', {
        description: '您的浏览器不支持语音识别功能,请使用Chrome浏览器',
        duration: 3000,
      });
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognition();
    
    recognitionRef.current.continuous = true;
    recognitionRef.current.interimResults = true;
    recognitionRef.current.lang = 'zh-CN';

    recognitionRef.current.onresult = (event) => {
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        }
      }
      
      if (finalTranscript) {
        setTranscribedText(prev => prev + finalTranscript);
      }
    };

    recognitionRef.current.onerror = (event) => {
      console.error('语音识别错误:', event.error);
      toast.error('语音识别出错', {
        description: `错误: ${event.error}`,
        duration: 3000,
      });
      setIsTranscribing(false);
    };

    recognitionRef.current.onend = () => {
      setIsTranscribing(false);
      toast.success('语音识别已停止', {
        description: '语音转文字完成',
        duration: 3000,
      });
    };

    recognitionRef.current.start();
    setIsTranscribing(true);
    toast.success('语音识别已开始', {
      description: '请开始说话,系统将实时转换为文字...',
      duration: 3000,
    });
  };

  const stopTranscription = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsTranscribing(false);
    }
  };

  const clearTranscription = () => {
    setTranscribedText('');
    toast.info('已清除转写内容', {
      duration: 2000,
    });
  };

  const saveTranscription = async () => {
    if (transcribedText.trim()) {
      try {
        // 使用硅基流动API分析转写内容
        const response = await siliconflowApi.chatCompletion([
          {
            role: 'system',
            content: '你是一个学习助手，请分析用户提供的学习内容，提取关键知识点，并给出学习建议。'
          },
          {
            role: 'user',
            content: transcribedText
          }
        ]);

        let analysisResult = '';
        if (response && response.choices && response.choices.length > 0) {
          analysisResult = response.choices[0].message.content;
        }

        toast.success('语音转写内容已保存并分析', {
          description: analysisResult.length > 50 ? analysisResult.substring(0, 50) + '...' : analysisResult,
          duration: 5000,
        });
      } catch (error) {
        console.error('分析转写内容失败:', error);
        toast.success('语音转写内容已保存', {
          description: transcribedText.length > 50 ? transcribedText.substring(0, 50) + '...' : transcribedText,
          duration: 3000,
        });
      }
    } else {
      toast.error('转写内容不能为空', {
        duration: 2000,
      });
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-6 pixel-font">学习快速操作</h2>
      
      {showNoteInput && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="记录你的学习心得..."
            className="w-full h-24 p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex justify-end space-x-2 mt-3">
            <button
              onClick={() => setShowNoteInput(false)}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 text-sm font-medium"
            >
              取消
            </button>
            <button
              onClick={async () => {
                if (noteText.trim()) {
                  try {
                    // 使用硅基流动API分析笔记内容
                    const response = await siliconflowApi.chatCompletion([
                      {
                        role: 'system',
                        content: '你是一个学习助手，请分析用户提供的学习笔记，提取关键知识点，并给出学习建议。'
                      },
                      {
                        role: 'user',
                        content: noteText
                      }
                    ]);

                    let analysisResult = '';
                    if (response && response.choices && response.choices.length > 0) {
                      analysisResult = response.choices[0].message.content;
                    }

                    toast.success('学习笔记已保存并分析', {
                      description: analysisResult.length > 50 ? analysisResult.substring(0, 50) + '...' : analysisResult,
                      duration: 5000,
                    });
                  } catch (error) {
                    console.error('分析笔记失败:', error);
                    toast.success('学习笔记已保存', {
                      description: noteText.length > 50 ? noteText.substring(0, 50) + '...' : noteText,
                      duration: 3000,
                    });
                  }
                  setShowNoteInput(false);
                  setNoteText('');
                } else {
                  toast.error('笔记内容不能为空', {
                    duration: 2000,
                  });
                }
              }}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm font-medium"
            >
              保存
            </button>
          </div>
        </div>
      )}
      
      {isRecording && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-red-700 font-medium">正在录音...</span>
          </div>
          <span className="text-red-700 font-mono">{formatTime(recordingTime)}</span>
        </div>
      )}
      
      {audioURL && !isRecording && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-700 font-medium">录音已保存</span>
            <button 
              onClick={() => setAudioURL('')}
              className="text-green-600 hover:text-green-800 text-sm font-medium"
            >
              清除
            </button>
          </div>
          <audio controls src={audioURL} className="w-full">
            您的浏览器不支持音频播放
          </audio>
        </div>
      )}
      
      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-blue-700 font-medium">语音转文字</span>
          <div className="flex items-center space-x-2">
            {!isTranscribing ? (
              <button
                onClick={startTranscription}
                className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-xs font-medium"
              >
                开始转写
              </button>
            ) : (
              <button
                onClick={stopTranscription}
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 text-xs font-medium"
              >
                停止转写
              </button>
            )}
          </div>
        </div>
        
        {isTranscribing && (
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-blue-700 text-sm">正在转写中...</span>
          </div>
        )}
        
        {transcribedText && (
          <div className="mt-2">
            <textarea
              value={transcribedText}
              onChange={(e) => setTranscribedText(e.target.value)}
              placeholder="语音转写内容将显示在这里..."
              className="w-full h-24 p-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
            <div className="flex justify-end space-x-2 mt-2">
              <button
                onClick={clearTranscription}
                className="px-3 py-1 text-gray-600 hover:text-gray-800 text-xs font-medium"
              >
                清除
              </button>
              <button
                onClick={saveTranscription}
                className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-xs font-medium"
              >
                保存
              </button>
            </div>
          </div>
        )}
        
        {!isTranscribing && !transcribedText && (
          <p className="text-gray-600 text-sm">点击"开始转写"按钮,系统将实时将语音转换为文字</p>
        )}
      </div>
      
      {transcribedText && (
        <div className="mb-4 p-3 bg-gray-50 border border-gray-200 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-gray-700 text-sm">保留录音文件</span>
            <button
              onClick={() => setKeepRecording(!keepRecording)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                keepRecording ? 'bg-blue-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  keepRecording ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {keepRecording ? '录音文件将与转写文本一起保存' : '仅保存转写文本,不保留录音文件'}
          </p>
        </div>
      )}
      
      {/* 触发类操作 */}
      <div className="mb-6">
        <h3 className="text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">触发类</h3>
        <div className="space-y-3">
          {triggerActions.map((action) => (
            <div
              key={action.id}
              className={`flex items-center p-4 rounded-lg border border-gray-200 cursor-pointer transition-all duration-200 hover:bg-gray-50 ${
                activeAction === action.id ? 'bg-gray-50 border-blue-300' : 'bg-white'
              }`}
              onClick={() => {
                if (action.id === 'note') {
                  setShowNoteInput(true);
                } else if (action.id === 'voice') {
                  if (isRecording) {
                    stopRecording();
                  } else {
                    startRecording();
                  }
                }
                setActiveAction(action.id);
                setTimeout(() => setActiveAction(null), 200);
              }}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${action.color} mr-4`}>
                <action.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">{action.label}</div>
                <div className="text-sm text-gray-500">{action.description}</div>
              </div>
              {action.id === 'voice' && isRecording && (
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      {/* 操作类 */}
      <div>
        <h3 className="text-sm font-bold text-gray-700 mb-3 uppercase tracking-wide">操作类</h3>
        <div className="space-y-3">
          {operationActions.map((action) => (
            <div
              key={action.id}
              className={`flex items-center p-4 rounded-lg border border-gray-200 cursor-pointer transition-all duration-200 hover:bg-gray-50 ${
                activeAction === action.id ? 'bg-gray-50 border-green-300' : 'bg-white'
              }`}
              onClick={() => {
                if (action.id === 'plan') {
                  navigate('/study-plan');
                } else if (action.id === 'time') {
                  navigate('/study-time-management');
                }
                setActiveAction(action.id);
                setTimeout(() => setActiveAction(null), 200);
              }}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${action.color} mr-4`}>
                <action.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">{action.label}</div>
                <div className="text-sm text-gray-500">{action.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;
