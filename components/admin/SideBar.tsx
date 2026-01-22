'use client';


import { 
  LayoutDashboard, 
  Newspaper,
  UsersRound, 
  Wallet, 
  Video, 
  MessageSquareMore,
  Settings, 
  ChevronUp,
  UserRound,
  
} from 'lucide-react';
import Image from 'next/image';

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, active: false },
    { name: 'Quiz', icon: Newspaper, active: true },
    { name: 'Staff', icon: UsersRound, active: false },
    { name: 'Student', icon: UserRound, active: false },
    { name: 'Payment', icon: Wallet, active: false },
    { name: 'Message', icon: MessageSquareMore, active: false },
    { name: 'Live Sessions', icon: Video, active: false },
    { name: 'Settings', icon: Settings, active: false },
  ];

  return (
    <div className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col fixed left-0 top-0 z-50 font-sans">
      

      <div className="p-6 flex items-center gap-3 shrink-0">
        <div className="h-8 w-8 flex items-center justify-center text-xs font-bold text-black cursor-pointer">
           <img src="/logo.png" alt="Logo" className="object-contain" />
        </div>
        <h1 className="text-xl font-black tracking-tight text-gray-900 cursor-pointer">QEHBS ONLINE</h1>
      </div>

      {/* Navigation Menu */}
     
      <div className="flex-1  overflow-y-auto px-4 space-y-1 min-h-0">
        <div className="flex items-center justify-between text-gray-900 text-sm font-bold px-2 mb-2 mt-2">
            <span>Main Pages</span>
            <ChevronUp size={16} />
        </div>
        
        {menuItems.map((item) => (
          <button
            key={item.name}
            className={`w-full cursor-pointer flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-[SF Pro Display] font-normal leading-none tracking-normal font-medium transition-colors ${
              item.active
                ? 'bg-[#e6f2f8] text-[#0082b4]' 
                : 'text-black hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <item.icon size={20} strokeWidth={item.active ? 2.5 : 2} />
            {item.name}
          </button>
        ))}
      </div>

    
      <div className="p-4 shrink-0">
        <div className="w-full bg-gradient-to-b from-[#004e63] to-[#0082b4] rounded-3xl p-5 flex flex-col justify-between text-white relative overflow-hidden shadow-lg">
            
            
            <div className="flex justify-between items-start mb-4">
                <div className="w-11 h-11 bg-[#f1f6f8] rounded-full flex items-center justify-center overflow-hidden">
   <img src="/popper.png" alt="popper" className="w-[30px]" />
   
</div>
                
            </div>

            
            <p className="text-right text-sm md:text-xs">Upgrade Promo%</p>
            <h3 className="text-lg font-bold mb-2 leading-tight">Upgrade to Premium</h3>
            <p className="text-[10px] text-blue-100 leading-relaxed mb-4">
                Unlock advanced analytics, auto-reports, and unlimited quiz creation.
            </p>

          
            <button className="w-full py-2.5 cursor-pointer bg-white text-[#0082b4] text-xs font-bold rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
                Upgrade Now
            </button>
        </div>
      </div>

    </div>
  );
};

export default Sidebar;