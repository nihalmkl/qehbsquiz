

'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface QuestionData {
  id: string;
  title: string;
  options: { text: string; correct: boolean }[];
  correctAnswer: string;
  explanation: string;
}

interface AddQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (question: QuestionData) => void;
  initialData?: QuestionData | null; 
}

const CreateQuizModal = ({ isOpen, onClose, onSave, initialData }: AddQuestionModalProps) => {

  const [questionText, setQuestionText] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');
  const [opt3, setOpt3] = useState('');
  const [opt4, setOpt4] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [explanation, setExplanation] = useState('');

  
  useEffect(() => {
    if (isOpen && initialData) {
      setQuestionText(initialData.title);
      setOpt1(initialData.options[0]?.text || '');
      setOpt2(initialData.options[1]?.text || '');
      setOpt3(initialData.options[2]?.text || '');
      setOpt4(initialData.options[3]?.text || '');
      setCorrectAnswer(initialData.correctAnswer);
      setExplanation(initialData.explanation);
    } else if (isOpen && !initialData) {
      
      setQuestionText('');
      setOpt1(''); setOpt2(''); setOpt3(''); setOpt4('');
      setCorrectAnswer(''); setExplanation('');
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleSave = () => {
    const newQuestion: QuestionData = {
      id: initialData ? initialData.id : Date.now().toString(), 
      title: questionText,
      options: [
        { text: opt1, correct: opt1 === correctAnswer },
        { text: opt2, correct: opt2 === correctAnswer },
        { text: opt3, correct: opt3 === correctAnswer },
        { text: opt4, correct: opt4 === correctAnswer },
      ],
      correctAnswer,
      explanation
    };

    onSave(newQuestion);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-[2rem] w-full max-w-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        <div className="p-8 pb-4 text-center relative">
          <h2 className="text-2xl font-bold text-gray-900">
            {initialData ? 'Edit Question' : 'Add New Question'}
          </h2>
          <button onClick={onClose} className="absolute right-6 top-6 p-2 text-gray-400 hover:bg-gray-100 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="p-8 pt-2 space-y-6 max-h-[70vh] overflow-y-auto">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide ml-1">Question Text</label>
            <input value={questionText} onChange={(e) => setQuestionText(e.target.value)} className="w-full p-4 border border-gray-200 rounded-2xl text-base font-medium focus:ring-2 focus:ring-[#0082b4] outline-none" placeholder="e.g. What is the capital of France?" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input value={opt1} onChange={(e) => setOpt1(e.target.value)} placeholder="Option A" className="w-full p-4 border rounded-2xl outline-none focus:border-blue-500" />
            <input value={opt2} onChange={(e) => setOpt2(e.target.value)} placeholder="Option B" className="w-full p-4 border rounded-2xl outline-none focus:border-blue-500" />
            <input value={opt3} onChange={(e) => setOpt3(e.target.value)} placeholder="Option C" className="w-full p-4 border rounded-2xl outline-none focus:border-blue-500" />
            <input value={opt4} onChange={(e) => setOpt4(e.target.value)} placeholder="Option D" className="w-full p-4 border rounded-2xl outline-none focus:border-blue-500" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide ml-1">Correct Answer</label>
              <input value={correctAnswer} onChange={(e) => setCorrectAnswer(e.target.value)} placeholder="Paste the correct option text" className="w-full p-4 border border-gray-200 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-green-500 outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide ml-1">Explanation</label>
              <input value={explanation} onChange={(e) => setExplanation(e.target.value)} placeholder="Why is this correct?" className="w-full p-4 border border-gray-200 rounded-2xl text-sm font-medium focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>
        </div>

        <div className="p-8 pt-4 flex items-center justify-end border-t border-gray-50">
           <button onClick={handleSave} className="px-8 py-3.5 bg-[#0082b4] rounded-xl text-sm font-bold text-white shadow-lg hover:bg-[#006e96] transition-colors">
             {initialData ? 'Update Question' : 'Save Question'}
           </button>
        </div>
      </div>
    </div>
  );
};

export default CreateQuizModal;







