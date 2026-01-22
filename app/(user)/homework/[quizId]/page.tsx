'use client';

import React, { useState, useEffect, use, useRef } from 'react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/lib/store/store'; 
import { setCurrentQuiz, fetchQuizzes } from '@/lib/store/slices/quizSlice';
import { 
  ChevronLeft, Clock, Check, Loader2 
} from 'lucide-react';
import Sidebar from '@/components/user/SideBar';
import Header from '@/components/user/Header';
import ScoreModal from '@/components/user/ScoreModal';


export default function QuizInterfacePage({ params }: { params: Promise<{ quizId: string }> }) {
  
  
  const { quizId } = use(params);

  const dispatch = useDispatch<AppDispatch>();
  const { currentQuiz, quizzes, loading } = useSelector((state: RootState) => state.quiz);
  const [timeLeft, setTimeLeft] = useState<number | null>(null); 
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: string }>({}); 
  const [isScoreModalOpen, setIsScoreModalOpen] = useState(false);
  const [score, setScore] = useState(0);


  useEffect(() => {
    if (quizzes.length === 0) {
      dispatch(fetchQuizzes()).then(() => dispatch(setCurrentQuiz(quizId)));
    } else {
      dispatch(setCurrentQuiz(quizId));
    }
  }, [dispatch, quizId, quizzes.length]);

  useEffect(() => {
    if (currentQuiz?.duration) {
      const minutes = parseInt(currentQuiz.duration.replace(/\D/g, '')) || 0;
      setTimeLeft(minutes * 60);
      setIsTimerRunning(true); // Reset to running when new quiz loads
    }
  }, [currentQuiz]);


  useEffect(() => {
    if (timeLeft === null || !isTimerRunning) return; 

    if (timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleTimeUp();
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [timeLeft, isTimerRunning]);

 const handleTimeUp = () => {
    setIsTimerRunning(false); // Stop timer
    calculateScore();
    setIsScoreModalOpen(true);
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (quizzes.length === 0) {
      dispatch(fetchQuizzes()).then(() => {
        // 👇 4. Use the unwrapped 'quizId' here
        dispatch(setCurrentQuiz(quizId));
      });
    } else {
      
      dispatch(setCurrentQuiz(quizId));
    }
  }, [dispatch, quizId, quizzes.length]);

  // Handle Loading State
  if (loading || !currentQuiz) {
    return (
      <div className="flex-1 bg-[#fafafa] min-h-screen flex items-center justify-center ml-64">
        <Loader2 className="animate-spin text-[#0082b4]" size={40} />
      </div>
    );
  }

  const questions = currentQuiz.questions;
  const currentQ = questions[currentQuestionIndex];
  const totalSteps = questions.length;

  // Handle Selection
  const handleOptionSelect = (optionText: string) => {
    setSelectedOption(optionText);
    setUserAnswers(prev => ({ ...prev, [currentQuestionIndex]: optionText }));
  };

  // Handle Next
 const handleNextClick = () => {
    const totalSteps = currentQuiz?.questions.length || 0;

    if (currentQuestionIndex < totalSteps - 1) {
      // Next Question Logic
      setCurrentQuestionIndex(prev => prev + 1);
      const nextAnswer = userAnswers[currentQuestionIndex + 1];
      setSelectedOption(nextAnswer || null);

    } else {
      // --- FINISH QUIZ LOGIC ---
      setIsTimerRunning(false); // 👈 
      calculateScore();
      setIsScoreModalOpen(true);
    }
  };

  // Simple Score Calculation
  const calculateScore = () => {
    let tempScore = 0;
    questions.forEach((q, index) => {
      const userAnswer = userAnswers[index];
      const correctOpt = q.options.find(opt => opt.correct);
      
      if (correctOpt && userAnswer === correctOpt.text) {
        tempScore++;
      }
    });
    setScore(tempScore);
  };

  

  return (
    <div className="flex-1 bg-[#fafafa] min-h-screen font-sans p-8 ml-64">
      <Sidebar/>
      
      <ScoreModal 
        isOpen={isScoreModalOpen} 
        onClose={() => setIsScoreModalOpen(false)} 
        score={score} 
        total={totalSteps}
      />

      <Header/>

      <h2 className="text-xl font-bold text-gray-900 mb-6">Homework</h2>

      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 min-h-[600px] relative">
        
    
        <div className="flex justify-between items-center mb-2">
            <div className="flex items-center gap-3">
                <Link href="/" className="h-8 w-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors">
                    <ChevronLeft size={20} />
                </Link>
                <h3 className="text-lg font-bold text-gray-900">{currentQuiz.title}</h3>
            </div>
            <div className={`flex items-center gap-2 font-bold px-4 py-2 rounded-xl transition-colors font-medium text-[25px] leading-[100%] tracking-[0px] font-[SF Pro Display]
                ${(timeLeft !== null && timeLeft < 60) ? 'bg-red-50 text-red-500' : 'bg-[#ffffff] text-[#0082b4]'}
            `}>
                <Clock size={18} />
                <span className="text-sm tracking-wide">
                  {timeLeft !== null ? formatTime(timeLeft) : "00:00:00"}
                </span>
            </div>
        </div>

        <p className="text-gray-400 text-xs ml-11 mb-8 max-w-lg">
           {currentQuiz.comments || "Please choose the best answer."}
        </p>

       
        <div className="flex items-center justify-between mb-12 px-4 relative">
            <div className="absolute left-0 right-16 top-1/2 h-0.5 bg-gray-100 -z-0"></div>
            {questions.map((_, index) => {
                const stepNum = index + 1;
                const isCompleted = index < currentQuestionIndex;
                const isCurrent = index === currentQuestionIndex;
                return (
                    <div key={index} className="relative z-10 bg-white px-2">
                        <div 
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all
                            ${isCompleted ? 'bg-[#0082b4] border-[#0082b4] text-white' : ''}
                            ${isCurrent ? 'bg-white border-[#0082b4] text-[#0082b4] ring-4 ring-blue-50' : ''}
                            ${!isCompleted && !isCurrent ? 'bg-white border-gray-200 text-gray-300' : ''}
                            `}
                        >
                            {isCompleted ? <Check size={14} strokeWidth={4} /> : (isCurrent ? <div className="w-2.5 h-2.5 bg-[#0082b4] rounded-full"></div> : null)}
                        </div>
                    </div>
                );
            })}
            <div className="text-[#0082b4] font-bold text-sm z-10 pl-4">
                {String(totalSteps).padStart(2, '0')}<span className="text-gray-300">/{String(totalSteps).padStart(2, '0')}</span>
            </div>
        </div>

        {/* --- DYNAMIC QUESTIONS --- */}
        <div className="mb-8">
            <h4 className="text-base font-bold text-gray-900 mb-6">
                {currentQuestionIndex + 1}. {currentQ.title}
            </h4>
            <div className="space-y-4">
                {currentQ.options.map((opt, i) => {
                    const label = String.fromCharCode(65 + i); 
                    const isSelected = selectedOption === opt.text;
                    
                    return (
                        <button 
                            key={i}
                            onClick={() => handleOptionSelect(opt.text)}
                            className="flex cursor-pointer items-center w-full text-left group transition-all rounded-full px-1 py-1 -ml-1 hover:bg-gray-50"
                        >
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center mr-3
                                ${isSelected ? 'border-[#0082b4]' : 'border-gray-300'}
                            `}>
                                {isSelected && <div className="w-3 h-3 bg-[#0082b4] rounded-full" />}
                            </div>
                            <span className={`text-sm ${isSelected ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>
                                {label}. {opt.text}
                            </span>
                        </button>
                    )
                })}
            </div>
        </div>

      
        <div className="flex items-end justify-between mt-12">
            <div className="border border-gray-200 rounded w-16 text-center overflow-hidden">
                <div className="bg-[#0082b4] text-white text-xs font-bold py-1">{currentQuestionIndex + 1}</div>
                <div className="bg-white py-2 space-y-1">
                    {currentQ.options.map((opt, i) => {
                         const letter = String.fromCharCode(65 + i);
                         const isSelected = selectedOption === opt.text;
                         return (
                            <div key={i} className={`text-[10px] font-bold ${isSelected ? 'text-[#0082b4]' : 'text-gray-300'}`}>
                                {letter}
                            </div>
                         )
                    })}
                </div>
            </div>

            <div className="flex gap-4">
                <button 
                    onClick={() => {
                        if(currentQuestionIndex > 0) {
                            const prevIndex = currentQuestionIndex - 1;
                            setCurrentQuestionIndex(prevIndex);
                            setSelectedOption(userAnswers[prevIndex] || null);
                        }
                    }}
                    disabled={currentQuestionIndex === 0}
                    className="px-5 py-2.5 cursor-pointer bg-gray-100 rounded-xl text-sm font-bold text-black hover:bg-gray-200 border-1
                     border-gray-700 transition-colors disabled:opacity-50"
                >
                    Back Go
                </button>
                <button 
                    onClick={handleNextClick}
                    className="px-8 py-2.5 bg-[#0082b4] hover:bg-[#006e96] text-white rounded-xl text-sm font-bold shadow-md shadow-blue-100 transition-colors cursor-pointer"
                >
                    {currentQuestionIndex === totalSteps - 1 ? 'Finish Quiz' : 'Next'}
                </button>
            </div>
        </div>

      </div>
    </div>
  );
}

