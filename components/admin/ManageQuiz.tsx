
'use client';

import { 
  
  Filter, ChevronDown, MoreHorizontal, 
  Loader2 
} from 'lucide-react';
import { useEffect, useState } from 'react';
import Header from './Header';

interface QuizData {
  _id: string;
  title: string;
  duration: string;
  questions: any[];
  createdAt: string;
}

interface ManageQuizProps {
  onCreateNewClick: () => void;
}

const ManageQuiz = ({ onCreateNewClick }: ManageQuizProps) => {
  
  const [quizzes, setQuizzes] = useState<QuizData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const totalPages = Math.max(1, Math.ceil(quizzes.length / itemsPerPage));
  const indexOfLastQuiz = currentPage * itemsPerPage;
  const indexOfFirstQuiz = indexOfLastQuiz - itemsPerPage;
  const currentQuizzes = quizzes.slice(indexOfFirstQuiz, indexOfLastQuiz);

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };
  // Fetch Data from API
  const fetchQuizzes = async () => {
    try {
      const res = await fetch('/api/admin/quiz', { cache: 'no-store' });
      const data = await res.json();
      
      if (Array.isArray(data)) {
        setQuizzes(data);
      }
    } catch (error) {
      console.error("Failed to load quizzes", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuizzes();
  }, []);

  return (
    <div className="flex-1 min-h-screen bg-[#f8f9fa] p-8 ml-64 font-sans">
      
      
      <Header/>

     
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Manage Quiz</h2>
        <button 
          onClick={onCreateNewClick}
          className="bg-[#0082b4] text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-[#006e96] transition-colors shadow-sm"
        >
          Create New Quizzes
        </button>
      </div>

      <div className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-gray-100 min-h-[600px] flex flex-col">
        
        <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-gray-900">Active Quizzes ({quizzes.length})</h3>
            <div className="flex items-center gap-3">
                <div className="relative">
                    <button className="flex items-center gap-2 px-4 py-2 bg-[#f8f9fa] rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">
                        Active
                        <ChevronDown size={16} />
                    </button>
                </div>
                <button className="flex items-center gap-2 px-3 py-2 bg-[#f8f9fa] rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100">
                    <span className="text-sm font-medium">Filter</span>
                    <Filter size={16} />
                </button>
            </div>
        </div>

        {/* -------table content--------- */}
        <div className="flex-1 overflow-auto">
            {isLoading ? (
                <div className="flex items-center justify-center h-64">
                    <Loader2 className="animate-spin text-[#0082b4]" size={40} />
                </div>
            ) : quizzes.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                    <p>No quizzes found.</p>
                    <button onClick={onCreateNewClick} className="text-[#0082b4] font-bold mt-2 hover:underline">Create one now</button>
                </div>
            ) : (
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-gray-900 text-xs font-bold border-b border-gray-100">
                            <th className="py-4 pl-4 w-12"><input type="checkbox" className="rounded border-gray-300" /></th>
                            <th className="py-4 font-bold">S.No</th>
                            <th className="py-4 font-bold">Quiz Title</th>
                            <th className="py-4 font-bold">Questions</th>
                            <th className="py-4 font-bold">Quiz Time Duration</th>
                            <th className="py-4 pr-4 text-right"></th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-gray-600">
                        {quizzes.map((quiz, index) => (
                            <tr key={quiz._id} className="hover:bg-gray-50 border-b border-dashed border-gray-100 last:border-0 transition-colors group">
                                <td className="py-4 pl-4">
                                    <input type="checkbox" className="rounded border-gray-300 text-blue-500 focus:ring-blue-500" />
                                </td>
                                <td className="py-4 font-medium">{String(index + 1).padStart(2, '0')}</td>
                                <td className="py-4 text-gray-900 font-medium">{quiz.title}</td>
                                <td className="py-4">{quiz.questions?.length || 0} Questions</td>
                                <td className="py-4">{quiz.duration}</td>
                                <td className="py-4 pr-4 text-right">
                                    <button className=" hover:bg-gray-100 rounded-full border-1 border-gray-900 text-gray-900 hover:text-gray-600">
                                        <MoreHorizontal size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>

        {/* ---------pagination------ */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
            <button 
                onClick={handlePrevious}
                disabled={currentPage === 1}
                className={`
                    px-5 py-2 rounded-xl text-sm font-bold border transition-colors
                    ${currentPage === 1 
                        ? 'border-gray-100 text-gray-300 cursor-not-allowed' 
                        : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                    }
                `}
            >
                Previous
            </button>
            <span className="text-sm">
                <span className="font-bold text-gray-900">
                    {String(currentPage).padStart(2, '0')}
                </span>
                <span className="text-gray-400 font-medium">
                    /{String(totalPages).padStart(2, '0')}
                </span>
            </span>

            {/* Next Page Button */}
            <button 
                onClick={handleNext}
                disabled={currentPage === totalPages}
                className={`
                    px-5 py-2 rounded-xl text-sm font-bold transition-colors
                    ${currentPage === totalPages
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        : 'bg-[#0082b4] text-white hover:bg-[#006e96]'
                    }
                `}
            >
                Next Page
            </button>
        </div>

      </div>
    </div>
  );
};

export default ManageQuiz;