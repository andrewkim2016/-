import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Bot, AlertCircle, Loader2, LogOut, FileText } from 'lucide-react';
import { ai, SYSTEM_INSTRUCTION, REPORT_GENERATION_PROMPT } from '../lib/gemini';
import { Message, MeetingReport } from '../types';
import { cn } from '../lib/utils';
import { GenerateContentResponse } from '@google/genai';

interface ChatInterfaceProps {
  onShowReport: (report: string) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onShowReport }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: '어서 오세요, 리더님. 오늘 1:1 미팅 시간 내주셔서 감사합니다. 사실... 드릴 말씀이 좀 있었어요.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    if (input.trim() === '미팅 종료') {
      terminateMeeting();
      return;
    }

    const userMessage: Message = { role: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const chatHistory = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }]
      }));

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...chatHistory, { role: 'user', parts: [{ text: input }] }],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        }
      });

      const modelText = response.text || '죄송해요, 잠시 멍해졌네요. 다시 말씀해 주시겠어요?';
      setMessages((prev) => [...prev, { role: 'model', text: modelText }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) => [...prev, { role: 'model', text: '통신 중에 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const terminateMeeting = async () => {
    setIsEnding(true);
    try {
      const meetingContext = messages.map(m => `${m.role === 'user' ? '리더' : '김대리'}: ${m.text}`).join('\n');
      
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: `${REPORT_GENERATION_PROMPT}\n\n[미팅 기록]\n${meetingContext}`,
      });

      if (response.text) {
        onShowReport(response.text);
      }
    } catch (error) {
      console.error('Report generation error:', error);
      alert('보고서 생성 중 오류가 발생했습니다.');
    } finally {
      setIsEnding(false);
    }
  };

  return (
    <div id="chat-container" className="flex flex-col h-full max-w-4xl mx-auto bg-white/50 backdrop-blur-md rounded-2xl shadow-xl border border-gray-200/50 overflow-hidden">
      {/* Header */}
      <div id="chat-header" className="px-6 py-4 bg-white border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <User size={20} />
          </div>
          <div>
            <h2 className="font-semibold text-gray-900">김민수 대리</h2>
            <p className="text-xs text-green-500 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              대화 중...
            </p>
          </div>
        </div>
        <button
          id="terminate-btn"
          onClick={terminateMeeting}
          disabled={isEnding}
          className="flex items-center gap-2 px-4 py-2 bg-rose-50 text-rose-600 hover:bg-rose-100 rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
        >
          {isEnding ? <Loader2 className="animate-spin" size={16} /> : <LogOut size={16} />}
          미팅 종료
        </button>
      </div>

      {/* Messages */}
      <div id="messages-area" className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((message, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "flex w-full mb-4",
              message.role === 'user' ? "justify-end" : "justify-start"
            )}
          >
            <div className={cn(
              "flex gap-3 max-w-[80%]",
              message.role === 'user' && "flex-row-reverse"
            )}>
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                message.role === 'user' ? "bg-gray-100 text-gray-600" : "bg-blue-100 text-blue-600"
              )}>
                {message.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={cn(
                "px-4 py-3 rounded-2xl text-sm leading-relaxed",
                message.role === 'user' 
                  ? "bg-slate-900 text-white rounded-tr-none" 
                  : "bg-white border border-gray-100 text-gray-800 shadow-sm rounded-tl-none"
              )}>
                {message.text}
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-50 border border-gray-100 px-4 py-2 rounded-2xl flex items-center gap-2">
              <Loader2 className="animate-spin text-gray-400" size={16} />
              <span className="text-xs text-gray-400">김대리가 생각 중입니다...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div id="input-area" className="p-4 bg-white border-t border-gray-100">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="flex gap-2"
        >
          <input
            id="chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="김대리에게 따뜻한 말을 건네보세요..."
            disabled={isLoading || isEnding}
            className="flex-1 bg-gray-50 border-none focus:ring-2 focus:ring-blue-500 rounded-xl px-4 py-3 text-sm transition-all disabled:opacity-50"
          />
          <button
            id="send-btn"
            type="submit"
            disabled={!input.trim() || isLoading || isEnding}
            className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center hover:bg-slate-800 transition-all disabled:opacity-30 disabled:hover:bg-slate-900"
          >
            <Send size={20} />
          </button>
        </form>
        <p className="mt-2 text-[10px] text-gray-400 text-center">
          리더로서 김대리의 성취를 축하하거나 커리어 고민을 들어주세요.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;
