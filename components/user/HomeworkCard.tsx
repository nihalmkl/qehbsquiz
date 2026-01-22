'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface HomeworkCardProps {
  id: string; 
  type: 'blue' | 'orange';
  title: string;
  topic: string;
  questions: string;
  duration: string;
  date: string;
}

const HomeworkCard = ({ id, type, title, topic, questions, duration, date }: HomeworkCardProps) => {
  const imageSrc = type === 'blue' ? '/bluecard.png' : '/orange.png';
  
  return (
    <div className="bg-white rounded-[1.5rem] p-5 shadow-sm border border-gray-100 flex items-start gap-6 hover:shadow-md transition-shadow">
      <div className="w-36 h-40 shrink-0 relative rounded-2xl overflow-hidden">
         <Image 
            src={imageSrc} 
            alt={topic}
            fill
            className="object-fill"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
         />
      </div>

      <div className="flex-1 flex flex-col justify-between py-1">
        <div>
            <h4 className="text-lg font-bold text-gray-900 mb-3 leading-snug break-words max-w-[12ch]">
                {title}
            </h4>
            <div className="space-y-2.5">
                
                <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-gray-900">Number of Questions:</span>
                    <span className="font-semibold text-gray-700">{questions}</span>
                </div>

                <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-gray-900">Duration:</span>
                    <span className="font-semibold text-gray-700">{duration}</span>
                </div>
                
                {/* Date */}
                <div className="flex justify-between items-center text-sm">
                    <span className="font-bold text-gray-900">Date:</span>
                    <span className="font-semibold text-gray-700">{date}</span>
                </div>
            </div>
        </div>

        <div className="flex justify-end mt-2">
         <Link href={`homework/${id}`}>
             <button className="bg-[#0082b4] cursor-pointer hover:bg-[#006e96] text-white text-xs 
             font-bold px-6 py-2.5 rounded-lg shadow-sm transition-colors">
                Attend Now
             </button>
         </Link>
        </div>
      </div>
    </div>
  );
};

export default HomeworkCard;

