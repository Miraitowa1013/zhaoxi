// API服务配置文件
// 注意：在实际生产环境中，API密钥应该存储在环境变量中，而不是直接写在代码里

// 硅基流动API配置
export const SILICONFLOW_CONFIG = {
  baseUrl: 'https://api.siliconflow.cn/v1', // 硅基流动API基础URL
  apiKey: 'sk-tnzuxxkuptjwcmeoeexkjdowbnbdqsnclxexsejagidgjfug', // 用户提供的API密钥
  model: 'deepseek-ai/DeepSeek-V3.2' // 指定使用的模型
};

// DeepSeek API配置
export const DEEPSEEK_CONFIG = {
  baseUrl: 'https://api.deepseek.com/v1', // DeepSeek API基础URL
  // 注意：API密钥应该通过环境变量或安全的后端服务获取
};

// 通用的API请求函数
export const makeApiRequest = async (endpoint, data = {}, method = 'POST', apiKey = '', baseUrl = '') => {
  try {
    // 在实际应用中，API密钥应该从安全的地方获取
    // 优先使用传入的apiKey，如果没有则使用环境变量
    const key = apiKey || import.meta.env.VITE_DEEPSEEK_API_KEY || '';
    
    if (!key) {
      throw new Error('API密钥未配置');
    }

    // 使用传入的baseUrl，如果没有则使用DeepSeek的baseUrl
    const url = baseUrl ? `${baseUrl}${endpoint}` : `${DEEPSEEK_CONFIG.baseUrl}${endpoint}`;

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`
      },
      body: method !== 'GET' ? JSON.stringify(data) : undefined
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`API请求失败: ${response.status} - ${errorData.error || response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API请求错误:', error);
    throw error;
  }
};

// DeepSeek特定API调用示例
export const deepseekApi = {
  // 聊天完成API
  chatCompletion: async (messages, model = 'deepseek-chat', apiKey = '') => {
    return makeApiRequest('/chat/completions', {
      model,
      messages
    }, 'POST', apiKey, DEEPSEEK_CONFIG.baseUrl);
  },
  
  // 文本翻译API
  translate: async (text, targetLang = 'zh', sourceLang = 'auto', apiKey = '') => {
    // DeepSeek的翻译API也通过聊天完成接口实现
    const messages = [
      {
        role: 'system',
        content: `你是一个专业的翻译助手。请将用户提供的文本从${sourceLang === 'auto' ? '自动检测的语言' : sourceLang}翻译成${targetLang}。只返回翻译结果，不要包含其他内容。`
      },
      {
        role: 'user',
        content: text
      }
    ];
    
    // 使用聊天完成API进行翻译
    const response = await makeApiRequest('/chat/completions', {
      model: 'deepseek-chat',
      messages,
      temperature: 0.3,
      max_tokens: 1000
    }, 'POST', apiKey, DEEPSEEK_CONFIG.baseUrl);
    
    // 提取翻译结果
    if (response && response.choices && response.choices.length > 0) {
      return {
        result: response.choices[0].message.content,
        ...response
      };
    }
    
    throw new Error('翻译API返回格式不正确');
  },
  
  // 图像识别API
  imageRecognition: async (imageUrl, prompt, apiKey = '') => {
    // DeepSeek的图像识别也通过聊天完成接口实现
    const messages = [
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: prompt
          },
          {
            type: 'image_url',
            image_url: {
              url: imageUrl
            }
          }
        ]
      }
    ];
    
    // 使用支持图像的多模态模型
    const response = await makeApiRequest('/chat/completions', {
      model: 'deepseek-chat', // DeepSeek可能不支持多模态，这里使用文本模型
      messages: [
        {
          role: 'user',
          content: `${prompt}\n\n图片URL: ${imageUrl}`
        }
      ],
      max_tokens: 1000
    }, 'POST', apiKey, DEEPSEEK_CONFIG.baseUrl);
    
    // 提取识别结果
    if (response && response.choices && response.choices.length > 0) {
      return {
        result: response.choices[0].message.content,
        ...response
      };
    }
    
    throw new Error('图像识别API返回格式不正确');
  }
};

// 硅基流动特定API调用示例
export const siliconflowApi = {
  // 聊天完成API
  chatCompletion: async (messages, model = SILICONFLOW_CONFIG.model, apiKey = SILICONFLOW_CONFIG.apiKey) => {
    return makeApiRequest('/chat/completions', {
      model,
      messages
    }, 'POST', apiKey, SILICONFLOW_CONFIG.baseUrl);
  },
  
  // 文本翻译API - 修正实现
  translate: async (text, targetLang = 'zh', sourceLang = 'auto', apiKey = SILICONFLOW_CONFIG.apiKey) => {
    // 硅基流动的翻译API通常通过聊天完成接口实现
    // 使用系统提示来指导模型进行翻译
    const messages = [
      {
        role: 'system',
        content: `你是一个专业的翻译助手。请将用户提供的文本从${sourceLang === 'auto' ? '自动检测的语言' : sourceLang}翻译成${targetLang}。只返回翻译结果，不要包含其他内容。`
      },
      {
        role: 'user',
        content: text
      }
    ];
    
    // 使用聊天完成API进行翻译，指定正确的模型名称
    const response = await makeApiRequest('/chat/completions', {
      model: SILICONFLOW_CONFIG.model, // 使用配置的模型
      messages,
      temperature: 0.3, // 降低温度以获得更确定的翻译结果
      max_tokens: 1000
    }, 'POST', apiKey, SILICONFLOW_CONFIG.baseUrl);
    
    // 提取翻译结果
    if (response && response.choices && response.choices.length > 0) {
      return {
        result: response.choices[0].message.content,
        ...response
      };
    }
    
    throw new Error('翻译API返回格式不正确');
  },
  
  // 图像识别API
  imageRecognition: async (imageUrl, prompt, apiKey = SILICONFLOW_CONFIG.apiKey) => {
    // 硅基流动的图像识别通常也通过聊天完成接口实现
    // 使用多模态模型处理图像
    const messages = [
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: prompt
          },
          {
            type: 'image_url',
            image_url: {
              url: imageUrl
            }
          }
        ]
      }
    ];
    
    // 使用支持图像的多模态模型
    const response = await makeApiRequest('/chat/completions', {
      model: SILICONFLOW_CONFIG.model, // 使用配置的模型
      messages,
      max_tokens: 1000
    }, 'POST', apiKey, SILICONFLOW_CONFIG.baseUrl);
    
    // 提取识别结果
    if (response && response.choices && response.choices.length > 0) {
      return {
        result: response.choices[0].message.content,
        ...response
      };
    }
    
    throw new Error('图像识别API返回格式不正确');
  }
};
