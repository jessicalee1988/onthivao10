/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  BookOpen, 
  Brain, 
  Mic2, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Home as HomeIcon,
  GraduationCap
} from 'lucide-react';
import { 
  PRONUNCIATION_TOPICS, 
  GRAMMAR_TOPICS, 
  Topic, 
  Question 
} from './constants';

type Screen = 'home' | 'module-select' | 'topic-list' | 'theory' | 'practice' | 'result';
type Category = 'pronunciation' | 'grammar';
type Module = 'theory' | 'practice';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [category, setCategory] = useState<Category | null>(null);
  const [module, setModule] = useState<Module | null>(null);
  const [currentTopic, setCurrentTopic] = useState<Topic | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // Navigation helpers
  const goHome = () => {
    setScreen('home');
    setCategory(null);
    setModule(null);
    setCurrentTopic(null);
  };

  const goBack = () => {
    if (screen === 'module-select') setScreen('home');
    else if (screen === 'topic-list') setScreen('module-select');
    else if (screen === 'theory' || screen === 'practice') setScreen('topic-list');
    else if (screen === 'result') setScreen('topic-list');
  };

  const selectCategory = (cat: Category) => {
    setCategory(cat);
    setScreen('module-select');
  };

  const selectModule = (mod: Module) => {
    setModule(mod);
    setScreen('topic-list');
  };

  const selectTopic = (topic: Topic) => {
    setCurrentTopic(topic);
    if (module === 'theory') {
      setScreen('theory');
    } else {
      setScreen('practice');
      setCurrentQuestionIndex(0);
      setScore(0);
      setSelectedOption(null);
      setIsAnswered(false);
    }
  };

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === currentTopic?.questions[currentQuestionIndex].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (!currentTopic) return;
    if (currentQuestionIndex < currentTopic.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setScreen('result');
    }
  };

  const topics = category === 'pronunciation' ? PRONUNCIATION_TOPICS : GRAMMAR_TOPICS;

  return (
    <div className="min-h-screen bg-[#F8F9FE] text-slate-800 font-sans flex flex-col w-full max-w-5xl mx-auto shadow-xl overflow-hidden relative md:my-8 md:rounded-[2.5rem] md:h-[90vh]">
      {/* Top Bar */}
      {screen !== 'home' && (
        <header className="bg-[#4A148C] text-white p-4 md:p-6 flex items-center justify-between sticky top-0 z-10 shadow-md">
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="p-2 hover:bg-white/10 rounded-full transition-colors" title="Quay lại">
              <ChevronLeft size={24} />
            </button>
            <h1 className="font-bold text-lg md:text-xl truncate">
              {screen === 'module-select' ? (category === 'pronunciation' ? 'Phát âm' : 'Ngữ pháp') : 
               screen === 'topic-list' ? (module === 'theory' ? 'Lý thuyết' : 'Luyện tập') :
               currentTopic?.title}
            </h1>
          </div>
          <button onClick={goHome} className="p-2 hover:bg-white/10 rounded-full transition-colors" title="Trang chủ">
            <HomeIcon size={24} />
          </button>
        </header>
      )}

      <main className="flex-1 overflow-y-auto p-6">
        <AnimatePresence mode="wait">
          {screen === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center text-center pt-6 md:pt-12"
            >
              <div className="bg-[#4A148C] p-5 rounded-[2rem] mb-6 shadow-lg">
                <GraduationCap size={56} className="text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-[#4A148C] mb-2 tracking-tight">Tự tin vào 10</h1>
              <h2 className="text-xl md:text-2xl font-bold text-[#F06292] mb-10">Ôn thi Tiếng Anh 9</h2>
              <p className="text-slate-500 mb-12 max-w-md text-lg">Hệ thống ôn tập Phát âm và Ngữ pháp toàn diện cho kỳ thi vào lớp 10</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
                <button 
                  onClick={() => selectCategory('pronunciation')}
                  className="bg-white border-2 border-slate-100 p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-pink-200 transition-all flex flex-col md:flex-row items-center gap-6 text-center md:text-left group"
                >
                  <div className="bg-[#4A148C] p-5 rounded-2xl text-white group-hover:scale-110 transition-transform shadow-lg shadow-purple-200">
                    <Mic2 size={36} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#4A148C]">Phát âm</h3>
                    <p className="text-slate-400">Âm tiết, trọng âm & quy tắc</p>
                  </div>
                </button>

                <button 
                  onClick={() => selectCategory('grammar')}
                  className="bg-white border-2 border-slate-100 p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-pink-200 transition-all flex flex-col md:flex-row items-center gap-6 text-center md:text-left group"
                >
                  <div className="bg-[#F06292] p-5 rounded-2xl text-white group-hover:scale-110 transition-transform shadow-lg shadow-pink-200">
                    <Brain size={36} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#4A148C]">Ngữ pháp</h3>
                    <p className="text-slate-400">Thì, cấu trúc & cách dùng</p>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {screen === 'module-select' && (
            <motion.div 
              key="module-select"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col md:flex-row gap-6 pt-4 max-w-4xl mx-auto w-full"
            >
              <div className="w-full text-center mb-4 md:hidden">
                <p className="text-slate-500 text-lg">Bạn muốn làm gì hôm nay?</p>
              </div>

              <button 
                onClick={() => selectModule('theory')}
                className="flex-1 bg-white border-2 border-slate-100 p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all flex flex-col items-center gap-6 text-center group"
              >
                <div className="bg-[#4A148C] p-6 rounded-full text-white group-hover:rotate-12 transition-transform shadow-lg">
                  <BookOpen size={48} />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-[#4A148C] mb-2">Lý thuyết</h3>
                  <p className="text-slate-400 text-lg">Học quy tắc và xem ví dụ</p>
                </div>
              </button>

              <button 
                onClick={() => selectModule('practice')}
                className="flex-1 bg-white border-2 border-slate-100 p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all flex flex-col items-center gap-6 text-center group"
              >
                <div className="bg-[#F06292] p-6 rounded-full text-white group-hover:scale-110 transition-transform shadow-lg">
                  <Sparkles size={48} />
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-[#4A148C] mb-2">Luyện tập</h3>
                  <p className="text-slate-400 text-lg">Kiểm tra kiến thức với câu hỏi</p>
                </div>
              </button>
            </motion.div>
          )}

          {screen === 'topic-list' && (
            <motion.div 
              key="topic-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col gap-4"
            >
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Chọn một chủ đề</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {topics.map((topic) => (
                  <button 
                    key={topic.id}
                    onClick={() => selectTopic(topic)}
                    className="bg-white border border-slate-100 p-5 rounded-[1.5rem] shadow-sm hover:border-pink-300 hover:bg-pink-50/30 transition-all flex items-center justify-between group"
                  >
                    <span className="font-bold text-[#4A148C] text-lg">{topic.title}</span>
                    <div className="bg-slate-50 p-2 rounded-xl group-hover:bg-pink-100 transition-colors">
                      <ChevronLeft size={20} className="rotate-180 text-slate-400 group-hover:text-[#F06292]" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {screen === 'theory' && currentTopic && (
            <motion.div 
              key="theory"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col gap-6"
            >
              <div className="bg-[#4A148C] text-white p-6 rounded-3xl shadow-lg">
                <h2 className="text-2xl font-bold mb-4">{currentTopic.theory.title}</h2>
                <div className="space-y-3">
                  {currentTopic.theory.rules.map((rule, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <div className="mt-1.5 w-2 h-2 rounded-full bg-pink-400 shrink-0" />
                      <p className="text-white/90 font-medium">{rule}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border-2 border-slate-100 p-6 rounded-3xl">
                <h3 className="text-lg font-bold text-[#4A148C] mb-4 flex items-center gap-2">
                  <Sparkles size={20} className="text-[#F06292]" />
                  Examples
                </h3>
                <div className="space-y-3">
                  {currentTopic.theory.examples.map((ex, i) => (
                    <div key={i} className="bg-slate-50 p-3 rounded-xl border-l-4 border-[#F06292]">
                      <p className="text-slate-700 italic">{ex}</p>
                    </div>
                  ))}
                </div>
              </div>

              {currentTopic.theory.tip && (
                <div className="bg-pink-50 border-2 border-pink-100 p-5 rounded-3xl flex gap-4 items-start">
                  <div className="bg-[#F06292] p-2 rounded-lg text-white">
                    <Brain size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#4A148C] mb-1">Mẹo nhỏ</h4>
                    <p className="text-[#4A148C]/80 text-sm">{currentTopic.theory.tip}</p>
                  </div>
                </div>
              )}

              <button 
                onClick={() => {
                  setModule('practice');
                  setScreen('practice');
                  setCurrentQuestionIndex(0);
                  setScore(0);
                  setSelectedOption(null);
                  setIsAnswered(false);
                }}
                className="mt-4 bg-[#F06292] text-white py-5 rounded-2xl font-bold shadow-lg hover:bg-[#E91E63] transition-colors flex items-center justify-center gap-2 text-lg"
              >
                Luyện tập ngay
              </button>
            </motion.div>
          )}

          {screen === 'practice' && currentTopic && (
            <motion.div 
              key="practice"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="flex flex-col h-full"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                  Câu hỏi {currentQuestionIndex + 1} / {currentTopic.questions.length}
                </span>
                <div className="w-32 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#F06292] transition-all duration-300" 
                    style={{ width: `${((currentQuestionIndex + 1) / currentTopic.questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="bg-white border-2 border-slate-100 p-6 rounded-3xl shadow-sm mb-8">
                <h2 className="text-xl font-bold text-[#4A148C] leading-relaxed">
                  {currentTopic.questions[currentQuestionIndex].text}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {currentTopic.questions[currentQuestionIndex].options.map((option, i) => {
                  const isCorrect = i === currentTopic.questions[currentQuestionIndex].correctAnswer;
                  const isSelected = selectedOption === i;
                  
                  let buttonClass = "bg-white border-2 border-slate-100 p-4 rounded-2xl text-left font-bold transition-all flex items-center justify-between ";
                  if (isAnswered) {
                    if (isCorrect) buttonClass += "border-green-500 bg-green-50 text-green-700 ";
                    else if (isSelected) buttonClass += "border-red-500 bg-red-50 text-red-700 ";
                    else buttonClass += "opacity-50 ";
                  } else {
                    buttonClass += "hover:border-pink-300 hover:bg-pink-50/30 active:scale-[0.98] ";
                  }

                  return (
                    <button 
                      key={i}
                      disabled={isAnswered}
                      onClick={() => handleAnswer(i)}
                      className={buttonClass}
                    >
                      <span>{option}</span>
                      {isAnswered && isCorrect && <CheckCircle2 size={20} className="text-green-500" />}
                      {isAnswered && isSelected && !isCorrect && <XCircle size={20} className="text-red-500" />}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 space-y-4"
                >
                  {currentTopic.questions[currentQuestionIndex].explanation && (
                    <div className="p-5 bg-blue-50 border-l-4 border-blue-500 rounded-r-xl">
                      <div className="flex gap-3 items-start">
                        <Brain size={20} className="text-blue-500 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-bold text-blue-900 text-sm mb-1">Giải thích</h4>
                          <p className="text-blue-800 text-sm leading-relaxed">
                            {currentTopic.questions[currentQuestionIndex].explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <button 
                    onClick={nextQuestion}
                    className="w-full bg-[#4A148C] text-white py-5 rounded-2xl font-bold shadow-lg hover:bg-[#311B92] transition-colors text-lg"
                  >
                    {currentQuestionIndex < currentTopic.questions.length - 1 ? 'Câu kế tiếp' : 'Xem kết quả'}
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {screen === 'result' && currentTopic && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center pt-10"
            >
              <div className="relative mb-8">
                <div className="w-40 h-40 rounded-full border-8 border-pink-100 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-5xl font-black text-[#4A148C]">{score}</span>
                    <span className="text-2xl font-bold text-slate-300">/{currentTopic.questions.length}</span>
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 bg-[#F06292] p-3 rounded-2xl text-white shadow-lg">
                  <Sparkles size={24} />
                </div>
              </div>

              <h2 className="text-3xl font-black text-[#4A148C] mb-2">
                {score === currentTopic.questions.length ? 'Tuyệt vời!' : score >= currentTopic.questions.length / 2 ? 'Làm tốt lắm!' : 'Cố gắng thêm nhé!'}
              </h2>
              <p className="text-slate-500 mb-10">Bạn đã hoàn thành phần ôn tập {currentTopic.title}.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-md">
                <button 
                  onClick={() => {
                    setScreen('practice');
                    setCurrentQuestionIndex(0);
                    setScore(0);
                    setSelectedOption(null);
                    setIsAnswered(false);
                  }}
                  className="bg-[#F06292] text-white py-5 rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2 text-lg"
                >
                  <RotateCcw size={20} />
                  Làm lại
                </button>
                <button 
                  onClick={() => setScreen('topic-list')}
                  className="bg-white border-2 border-slate-100 text-[#4A148C] py-5 rounded-2xl font-bold shadow-sm flex items-center justify-center gap-2 text-lg"
                >
                  <HomeIcon size={20} />
                  Về danh sách
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Branding */}
      {screen === 'home' && (
        <footer className="p-8 text-center">
          <p className="text-xs text-slate-300 font-bold uppercase tracking-widest">Dành cho học sinh lớp 9 ôn thi vào 10</p>
        </footer>
      )}
    </div>
  );
}
