import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, CheckCircle2, ChevronRight, RefreshCcw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ReportModalProps {
  report: string | null;
  onClose: () => void;
}

const ReportModal: React.FC<ReportModalProps> = ({ report, onClose }) => {
  if (!report) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="bg-white w-full max-w-2xl max-h-[85vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        >
          {/* Modal Header */}
          <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                <FileText size={24} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">1:1 미팅 분석 보고서</h2>
                <p className="text-sm text-gray-500">리더십 진단 및 코칭 제언</p>
              </div>
            </div>
            <button
              id="close-report-btn"
              onClick={onClose}
              className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto px-8 py-8 md:px-12">
            <article className="prose prose-slate max-w-none">
              <div id="report-content" className="markdown-body">
                <ReactMarkdown>{report}</ReactMarkdown>
              </div>
            </article>

            {/* Closing Advice */}
            <div className="mt-12 p-6 bg-indigo-50/50 rounded-2xl border border-indigo-100">
              <h3 className="flex items-center gap-2 text-indigo-900 font-bold mb-3">
                <CheckCircle2 size={18} />
                리더를 위한 최종 한마디
              </h3>
              <p className="text-sm text-indigo-800/80 leading-relaxed">
                김대리는 현재 리더님의 지지와 명확한 커리어 가이드라인을 간절히 원하고 있습니다. 
                오늘 미팅에서 나눈 따뜻한 대화가 실질적인 업무 환경의 변화(업무 조정, 권한 위임 등)로 이어질 때, 
                김대리는 최고의 성과를 내는 팀원으로 다시 태어날 것입니다.
              </p>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="px-8 py-6 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
             <button
              id="restart-session-btn"
              onClick={() => window.location.reload()}
              className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl text-sm font-semibold transition-all shadow-sm"
            >
              <RefreshCcw size={16} />
              새로운 미팅 시작
            </button>
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-8 py-3 bg-slate-900 text-white hover:bg-slate-800 rounded-xl text-sm font-semibold transition-all shadow-md group"
            >
              확인했습니다
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ReportModal;
