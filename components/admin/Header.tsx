import React from 'react'
import {Search, Bell, Sun, Command} from 'lucide-react'
const Header = () => {
  return (
    <header className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
             Emma Collins <span className="text-2xl">👋🏻</span>
           </h1>
         <p className="text-sm text-gray-500">Good evening..!</p>
       </div>

         <div className="flex items-center gap-6">
           {/* Search */}
          <div className="relative hidden md:block">
  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
  
  <input 
    type="text" 
    placeholder="Search here..." 
    
    className="pl-10 pr-20 py-2.5 bg-white border border-gray-200 rounded-full text-sm focus:outline-none w-64"
  />


  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
    

    <div className="h-4 w-[1px] bg-gray-200 mr-2"></div>

    <div className="flex items-center text-gray-400">
      <Command size={14} className="mr-0.5" />
      <span className="text-xs">K</span>
    </div>
    
  </div>
</div>
          
       
          <button className="text-gray-500 hover:text-gray-700"><Sun size={20} /></button>
          <button className="text-gray-500 hover:text-gray-700 relative">
             <Bell size={20} />
             <span className="absolute top-0 right-0 h-2 w-2 bg-transparent rounded-full border-2 border-[#f8f9fa]"></span>
          </button>
          {/* Profile */}
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="h-10 w-10 rounded-full bg-blue-100 overflow-hidden">
                 <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Profile" className="object-cover w-full h-full" />
            </div>
            <div className="hidden lg:block">
                <div className="flex items-center gap-1">
                    <span className="text-sm font-bold text-gray-900">My Profile</span>
                    <span className="text-blue-500 text-[10px]">●</span>
                </div>
                <p className="text-xs text-gray-500">Admin</p>
            </div>
          </div>
        </div>
      </header>
  )
}

export default Header