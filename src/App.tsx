/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import ReportModal from './components/ReportModal';
import { motion } from 'motion/react';
import { MessageSquare, Coffee, Sparkles } from 'lucide-react';

export default function App() {
  const [report, setReport] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-hidden flex flex-col">
      {/* Decorative Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-indigo-50/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-rose-50/50 rounded-full blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 px-8 py-6 flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2 group cursor-default">
          <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white group-hover:rotate-6 transition-transform">
            <MessageSquare size={20} fill="currentColor" />
          </div>
          <span className="font-bold text-xl tracking-tight">1:1 Meeting Lab</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-500">
            <Coffee size={14} />
            <span>비밀이 보장되는 안전한 대화 공간</span>
          </div>
          <div className="h-4 w-[1px] bg-gray-200 hidden md:block" />
          <div className="px-4 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-semibold shadow-sm flex items-center gap-2 text-indigo-600">
            <Sparkles size={12} />
            Prototype
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col px-4 pb-8 md:px-8">
        <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col">
          {/* Intro Section */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8 pt-4"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
              김대리와의 <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8">솔직한 대화</span>
            </h1>
            <p className="text-gray-500 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
              김대리는 오늘 조금 지쳐 보입니다. 업무 성과보다는 그의 마음을 먼저 읽어주세요.
              미팅이 끝나면 당신의 리더십 스타일을 분석해 드립니다.
            </p>
          </motion.div>

          {/* Chat Container */}
          <div className="flex-1 min-h-0">
            <ChatInterface onShowReport={(rep) => setReport(rep)} />
          </div>
        </div>
      </main>

      {/* Report Modal */}
      <ReportModal report={report} onClose={() => setReport(null)} />

      {/* Footer */}
      <footer className="relative z-10 py-6 px-8 text-center">
        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">
          Powered by Gemini AI • Focused on Human Leadership
        </p>
      </footer>
    </div>
  );
}

