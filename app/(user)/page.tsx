

'use client';

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/lib/store/store';
import { fetchQuizzes } from '@/lib/store/slices/quizSlice';
import HomeworkCard from '@/components/user/HomeworkCard'; 
import Sidebar from '@/components/user/SideBar';
import Header from '@/components/user/Header';
import { Loader2 } from 'lucide-react';

export default function HomeworkPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { quizzes, loading } = useSelector((state: RootState) => state.quiz);

  useEffect(() => {
    dispatch(fetchQuizzes());
  }, [dispatch]);

  return (
    <div className="flex-1 bg-[#fafafa] min-h-screen font-sans p-8 ml-64">
      <Sidebar />
      <Header />
      
      <h2 className="text-xl font-bold text-gray-900 mb-6">Homework</h2>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Loader2 className="animate-spin text-[#0082b4]" size={40} />
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {quizzes.map((quiz, index) => (
            <HomeworkCard
              key={quiz._id}
              id={quiz._id} 
              type={index % 2 === 0 ? 'orange' : 'blue'} 
              title={quiz.title}
              topic={quiz.comments || 'General Knowledge'}
              questions={String(quiz.questions.length)}
              duration={quiz.duration}
              date={new Date(quiz.createdAt || Date.now()).toLocaleDateString()}
            />
          ))}
        </div>
      )}
    </div>
  );
}