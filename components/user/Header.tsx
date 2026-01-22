import { Search, Sun, Bell, Command } from 'lucide-react'
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/lib/store/store';
import { fetchUserProfile } from '@/lib/store/slices/userSlice';
const Header = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { username, dob, avatar, loading } = useSelector((state: RootState) => state.user);

  useEffect(() => {
    dispatch(fetchUserProfile());
  }, [dispatch]);

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; 
    
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}:${month}:${year}`;
  };
    return(
       <header className="flex justify-between items-start mb-10">
        
           <div>
               <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                   {loading ? (
                     <span className="w-24 h-6 bg-gray-200 animate-pulse rounded"></span>
                   ) : (
                     capitalize(username)
                   )} 
                   <span className="text-xl">👋🏻</span> 
                   <span className="flex items-center gap-1 text-[10px] text-green-600 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Online
                   </span>
               </h1>
               <p className="text-xs text-gray-400 font-medium mt-1">
                 {loading ? "Loading..." : formatDate(dob)}
               </p>
           </div>

           <div className="flex items-center gap-6">
               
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

                {/* Icons */}
                <button className="text-gray-400 hover:text-gray-600"><Sun size={20} /></button>
                <button className="text-gray-400 hover:text-gray-600 relative">
                    <Bell size={20} />
                    <span className="absolute top-0 right-0 h-2 w-2 bg-transparent rounded-full border-2 border-white"></span>
                </button>


                <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                    <div className="h-9 w-9 rounded-full overflow-hidden border border-gray-100 bg-gray-100">
                        {/* Dynamic Avatar */}
                        <img src={avatar || "https://i.pravatar.cc/300?u=profile"} alt="Profile" className="object-cover w-full h-full" />
                    </div>
                    <div className="hidden lg:block leading-tight">
                        <div className="flex items-center gap-1">
                            <span className="text-sm font-bold text-gray-900">My Profile</span>
                            <span className="text-blue-500 text-[8px] align-top">●</span>
                        </div>
                        <p className="text-[10px] text-gray-400 font-medium">Student</p>
                    </div>
                </div>
           </div>
       </header>
    )
}

const capitalize = (s: string) => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';

export default Header