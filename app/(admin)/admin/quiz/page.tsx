'use client'
import CreateQuiz from "@/components/admin/CreateQuiz";
import Sidebar from "@/components/admin/SideBar";
import ManageQuiz from "@/components/admin/ManageQuiz";
import { useState } from "react";

export default function QuizPage() {
  const [activeView, setActiveView] = useState<'create' | 'manage'>('manage');
  return (
    <div className="flex min-h-screen bg-[#f8f9fa] font-sans">
      <Sidebar/>
      {activeView === 'create' ? (
        <CreateQuiz
            onManageClick={() => setActiveView('manage')} 
        />
      ) : (
        <ManageQuiz
            onCreateNewClick={() => setActiveView('create')} 
        />
      )}
    </div>
  );
}