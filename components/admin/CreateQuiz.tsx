


'use client';

import { Upload, Pencil, Trash2, CheckCircle2, ChevronsUp, Loader2, List, ArrowDownNarrowWide } from 'lucide-react';
import { useState } from 'react';
import CreateQuizModal from './CreateQuizModal';
import Header from './Header';


interface CreateQuizProps {
  onManageClick?: () => void;
}

interface QuestionData {
  id: string;
  title: string;
  options: { text: string; correct: boolean }[];
  correctAnswer: string;
  explanation: string;
}

const CreateQuiz = ({ onManageClick }: CreateQuizProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  
  const [editingQuestion, setEditingQuestion] = useState<QuestionData | null>(null);

  const [quizTitle, setQuizTitle] = useState('');
  const [quizDuration, setQuizDuration] = useState('20 min');
  const [quizComments, setQuizComments] = useState('');
  const [questions, setQuestions] = useState<QuestionData[]>([]);
  const [imageName, setImageName] = useState('IMG.362'); 

  

  
  const openAddModal = () => {
    setEditingQuestion(null); 
    setIsModalOpen(true);
  };

  const openEditModal = (question: QuestionData) => {
    setEditingQuestion(question); 
    setIsModalOpen(true);
  };

  
  const handleSaveQuestion = (savedQuestion: QuestionData) => {
    if (editingQuestion) {
      
      setQuestions(questions.map(q => (q.id === savedQuestion.id ? savedQuestion : q)));
    } else {
 
      setQuestions([...questions, savedQuestion]);
    }
  };

  
  const handleDeleteQuestion = (id: string) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const handlePublish = async () => {
    if(!quizTitle || questions.length === 0) {
      alert("Please add a Title and at least one Question.");
      return;
    }

    setIsPublishing(true);
    try {
      const response = await fetch('/api/admin/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: quizTitle,
          duration: quizDuration,
          comments: quizComments,
          image: imageName, 
          questions: questions
        })
      });

      const data = await response.json();
      if(response.ok) {
        alert("Quiz Published Successfully!");
        setQuizTitle('');
        setQuestions([]);
        setQuizComments('');
        if(onManageClick) onManageClick();
      } else {
        alert("Error: " + data.error);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to connect to server");
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="flex-1 min-h-screen bg-[#f8f9fa] p-8 ml-64 relative font-sans">
      
      <CreateQuizModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveQuestion} 
        initialData={editingQuestion} 
      />

     <Header/>

      <div className="flex items-center justify-between mb-6">
         <h2 className="text-xl font-bold text-gray-900">Create New Quiz</h2>
         <button 
           onClick={onManageClick}
           className="bg-[#0082b4] text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-[#006e96] transition-colors shadow-sm"
         >
           Manage Quizzes
         </button>
      </div>

      {/* FORM CARD */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-24">
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Title</label>
                <input 
                   type="text" 
                   value={quizTitle}
                   onChange={(e) => setQuizTitle(e.target.value)}
                   placeholder="e.g. Mathematics Final" 
                   className="w-full p-3 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-blue-500"
                />
            </div>

            <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Quiz Duration</label>
                <div className="relative">
                    <select 
                      value={quizDuration}
                      onChange={(e) => setQuizDuration(e.target.value)}
                      className="w-full p-3 border border-gray-200 rounded-xl text-sm font-bold appearance-none bg-white focus:outline-none"
                    >
                        <option>20 min</option>
                        <option>30 min</option>
                        <option>45 min</option>
                        <option>60 min</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                        <ChevronsUp size={16} className="rotate-180" />
                    </div>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Image</label>
                <div className="relative group cursor-pointer">
                    <input 
                      type="text" 
                      readOnly 
                      value={imageName} 
                      className="w-full p-3 pl-4 border border-gray-200 rounded-xl text-sm font-medium text-gray-800 bg-gray-50 focus:outline-none cursor-pointer" 
                    />
                    <span className="absolute left-20 top-1/2 -translate-y-1/2 text-blue-500 text-sm font-medium">Choose file</span>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-500">
                        <Upload size={18} />
                    </div>
                    <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={(e) => e.target.files?.[0] && setImageName(e.target.files[0].name)} />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Comments/Description</label>
                <input 
                   type="text" 
                   value={quizComments}
                   onChange={(e) => setQuizComments(e.target.value)}
                   placeholder="Short description..." 
                   className="w-full p-3 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:border-blue-500"
                />
            </div>
         </div>

         <button 
           onClick={openAddModal}
           className="bg-[#0082b4] text-white px-6 py-2.5 rounded-lg text-sm 
           font-semibold hover:bg-[#006e96] transition-colors shadow-sm mb-8 flex items-center gap-2"
         >
             Add Question <span>+</span>
         </button>

         {questions.length === 0 ? (
            <div className="text-center py-10 text-gray-400 border-2 border-dashed border-gray-100 rounded-xl">
               No questions added yet. Click "Add Question" to start.
            </div>
         ) : (
            <div className="space-y-8">
               <h3 className="text-lg font-bold text-gray-900 mb-4">Questions and Answer ({questions.length})</h3>
               
               {questions.map((q, index) => (
                  <div key={q.id} className="pb-8 border-b border-dashed border-gray-200 last:border-0">
                      <div className="flex justify-between items-start mb-3">
                          <h4 className="font-bold text-gray-800 flex gap-2">
                            <div className="mt-1 text-gray-800">
                             <ArrowDownNarrowWide size={15} strokeWidth={2.5} />
                          </div>
                              <span className="text-gray-400 text-sm mt-0.5">0{index + 1}.</span> 
                              {q.title}
                          </h4>
                          <div className="flex gap-3 text-gray-400">
                              <button onClick={() => openEditModal(q)} className="hover:text-blue-500 transition-colors">
                                <Pencil size={16} />
                              </button>
                              
                              <button onClick={() => handleDeleteQuestion(q.id)} className="hover:text-red-500 transition-colors">
                                <Trash2 size={16} />
                              </button>
                          </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 ml-8">
                          {q.options.map((opt, i) => (
                              <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                                  <span className="font-semibold text-gray-400">{String.fromCharCode(65 + i)})</span>
                                  <span className={opt.correct ? "text-[#0082b4] font-bold" : ""}>{opt.text}</span>
                                  {opt.correct && <CheckCircle2 size={16} className="text-green-500" />}
                              </div>
                          ))}
                      </div>
                  </div>
               ))}
            </div>
         )}
      </div>


      <div className="fixed bottom-0 right-0 w-[calc(100%-16rem)] bg-white border-t border-gray-200 p-4 px-8 flex justify-end gap-4 z-40">
          <button className="px-6 py-2.5 rounded-lg text-sm font-bold text-gray-600 hover:bg-gray-100 transition-colors">
            Save as Draft
          </button>
          <button 
            onClick={handlePublish}
            disabled={isPublishing}
            className="px-6 py-2.5 rounded-lg text-sm font-bold text-white bg-[#0082b4] hover:bg-[#006e96] transition-colors shadow-lg flex items-center gap-2 disabled:opacity-70"
          >
            {isPublishing ? <Loader2 className="animate-spin" size={16}/> : null}
            Publish Quizzes
          </button>
      </div>

    </div>
  );
};

export default CreateQuiz;

