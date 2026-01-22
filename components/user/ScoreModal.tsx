'use client';

import React from 'react';
import { Instagram, Facebook, Linkedin, MessageCircle, Star } from 'lucide-react';

interface ScoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  score: number;
  total: number;
}

const ScoreModal = ({ isOpen, onClose, score, total }: ScoreModalProps) => {
  if (!isOpen) return null;

  const percentage = Math.round((score / total) * 100);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 font-sans">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl p-8 pt-9 text-center animate-in fade-in zoom-in-95 duration-300">
        
        {/* Title & Subtitle */}
        <h2 className="text-[#0082b4] text-xl font-bold mb-2">Score Summary</h2>
        <p className="text-gray-500 text-xs font-medium max-w-[280px] mx-auto leading-relaxed mb-8">
           Dear Student, Thank you for your Participate check your Score
        </p>

        {/* Profile Image with Blue Border */}
        <div className="relative mx-auto w-28 h-28 mb-4">
             <div className="w-full h-full rounded-full border-[1px] border-[#0082b4] p-1 overflow-hidden">
                <img 
                  src="https://i.pravatar.cc/300?u=profile" 
                  alt="Student" 
                  className="w-full h-full object-cover rounded-full"
                />
             </div>
        </div>


        <h3 className="text-xl font-bold text-gray-900 mb-6">Great work!</h3>
        <div className="flex items-center justify-center gap-8 mb-8 border-b border-dashed border-gray-200 pb-8">
            <div className="flex items-center gap-1.5 text-sm font-bold text-gray-800">
                Your Score: {score}/{total} 
                <Star size={16} className="text-yellow-400 fill-yellow-400 mb-0.5" />
            </div>
            <div className="text-sm font-bold text-gray-800">
                Percentage ({percentage}%)
            </div>
        </div>

        <div className="flex gap-4 justify-center mb-8">
            <button className="px-8 py-3 rounded-xl border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors shadow-sm">
                View Result
            </button>
            <button className="px-8 py-3 rounded-xl bg-[#0082b4] text-white text-sm font-bold hover:bg-[#006e96] transition-colors shadow-md shadow-blue-100">
                Leaderboard
            </button>
        </div>

        <div className="flex justify-center gap-4 text-gray-400">
             <button className="p-2 border border-gray-300 rounded-full hover:border-[#0082b4] hover:text-[#0082b4] transition-all">
                <Instagram size={18} />
             </button>
             <button className="p-2 border border-gray-300 rounded-full hover:border-[#0082b4] hover:text-[#0082b4] transition-all">
                <Facebook size={18} />
             </button>
             <button className="p-2 border border-gray-300 rounded-full hover:border-[#0082b4] hover:text-[#0082b4] transition-all">
                <Linkedin size={18} />
             </button>
             <button className="p-2 border border-gray-300 rounded-full hover:border-[#0082b4] hover:text-[#0082b4] transition-all">
                <MessageCircle size={18} />
             </button>
        </div>

      </div>
    </div>
  );
};

export default ScoreModal;