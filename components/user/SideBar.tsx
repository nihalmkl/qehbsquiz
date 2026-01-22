

'use client';

import { 
  LayoutDashboard, 
  Link as LinkIcon, 
  CardSim, 
  ChartNoAxesColumn,
  Award, 
  NotepadText,
  Settings, 
  ChevronUp,
  FileOutput
} from 'lucide-react';
import Link from 'next/link';
import {  useRouter } from 'next/navigation'; 

const Sidebar = () => {
   const router = useRouter();     
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, active: false },
    { name: 'Homework', icon: NotepadText, active: true }, 
    { name: 'Previous Scores', icon: ChartNoAxesColumn, active: false },
    { name: 'Links', icon: LinkIcon, active: false },
    { name: 'Leaderboard', icon: Award, active: false },
    { name: 'Vocbulary Flashcard', icon: CardSim, active: false },
  ];

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' });
      
      if (res.ok) {
        router.refresh()
        router.push('/login')
      }
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <div className="w-64 h-screen bg-white flex flex-col fixed left-0 top-0 z-50 font-sans border-r border-gray-50">

      <div className="p-8 pb-8 flex items-center gap-3">
         <div className="h-8 w-8 rounded-md flex items-center justify-center ">
          
           <Link href='/'><img className="text-black text-xs font-bold cursor-pointer" src="/logo.png" alt="logo" /></Link>
         </div>
        <Link href='/'><h1 className="text-xl font-black tracking-tighter text-gray-900 cursor-pointer">QEHBS ONLINE</h1></Link> 
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-1">
        <div className="flex items-center justify-between text-gray-900 text-sm font-bold px-2 mb-4 mt-2">
            <span>Main Pages</span>
            <ChevronUp size={16} />
        </div>
        
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`w-full flex items-center  cursor-pointer gap-4 px-4 py-3 font-[SF Pro Display]
               font-normal leading-none tracking-normal rounded-xl text-sm font-medium transition-all ${
              item.active
                ? 'bg-[#f9f9f9] text-[#0082b4] shadow-sm' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <item.icon size={20} strokeWidth={item.active ? 2.5 : 2} />
            {item.name}
          </button>
        ))}
      </div>

      <div className="p-6 space-y-2 mb-4">
        <div className='bg-gray-100 rounded-xl'>
        <button className=" w-full flex items-center gap-4 px-4 py-3 text-gray-500 hover:text-gray-900 text-sm font-medium rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
            <Settings size={20} />
            Settings
        </button>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-3 text-gray-500 hover:text-red-600 text-sm
           font-medium rounded-xl cursor-pointer hover:bg-red-50 transition-colors"
        >
            <FileOutput size={20} />
            Logout
        </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;