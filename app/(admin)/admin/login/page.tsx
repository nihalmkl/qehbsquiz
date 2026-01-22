'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; 
import { User, Lock, Eye, EyeOff, Loader2 } from 'lucide-react';
import Image from 'next/image';

const LoginPage = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

 
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); 
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      
      router.replace('/admin/quiz'); 
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden font-sans">
      
      
      <div className="absolute inset-0 z-0">
        <Image
          src="/adminloginpage.png" 
          alt="Office Background"
          fill 
          priority 
          className="object-cover object-center" 
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
      </div>

   
      <div className="container relative z-10 mx-auto px-6 flex h-screen items-center justify-between">
        
       
        <div className="hidden lg:flex flex-col justify-end h-full pb-16 w-1/2 text-white">
          <div className="mb-6 flex items-center gap-3">
             <div className="relative h-16 w-48">
                <div className="flex items-center gap-3">
                   
                   <div>
                       <img className="h-15 w-13 object-contain shadow-lg" src="/logo.png" alt="logo" />
                   </div>
                  
                   <div className="flex flex-col justify-center text-white h-12"> 
                       <div className="flex flex-col items-start leading-none">

                <div className="h-8 ml-0.5 leading-tight text-white">
                  <QEHBSLogoText />
                </div>
                
                <div className="h-5 text-white ml-0.5">
                  <OnlineLogoText />
                </div>
              </div>
                   </div>
                </div>
             </div>
          </div>

          <h4 className="text-4xl font-bold leading-tight drop-shadow-lg ">
            Empower minds through <br /> every quiz..!
          </h4>
          <p className="text-sm text-gray-200 max-w-md mb-17 leading-relaxed drop-shadow-md">
            Manage, create, and analyze all in one place.<br />
            Your complete control hub for smarter quiz management.
          </p>
          
          <p className="text-xs text-gray-300">© 2025 QEHBS Limited - All right reserved.</p>
        </div>

       
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <div className="bg-white rounded-[2rem] shadow-2xl p-10 w-full max-w-[470px]">
            
            
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center justify-center gap-2">
                Welcome Back, Emma Collins <span className="text-2xl">👋🏻</span>
              </h2>
              <p className="text-xs text-gray-500 mt-2">
                Secure entry point for QEHBS admins<br />
                manage quizzes, users, reports, and analytics ✨
              </p>
            </div>

           
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg text-center font-medium">
                {error}
              </div>
            )}

            
            <form onSubmit={handleSubmit} className="space-y-5">
              
             
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <User size={20} />
                </div>
                <input
                  name="username"
                  type="text"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0082b4] focus:border-transparent transition-all text-gray-700 placeholder-gray-400"
                  placeholder="Username"
                  required
                />
              </div>

             
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <Lock size={20} />
                </div>
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-11 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0082b4] focus:border-transparent transition-all text-gray-700 placeholder-gray-400"
                  placeholder="Password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-[#0082b4] focus:ring-[#0082b4] border-gray-300 rounded cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700 cursor-pointer select-none">
                  Remember me
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#0082b4] hover:bg-[#006e96] text-white font-semibold py-3.5 rounded-xl transition-colors shadow-md hover:shadow-lg mt-2 flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Signing in...
                  </>
                ) : (
                  'Sign in'
                )}
              </button>
            </form>

            <div className="mt-8 text-center text-sm text-gray-600">
              Follow the <a href="#" className="text-[#0082b4] hover:underline">Rules</a> & <a href="#" className="text-[#0082b4] hover:underline">Privacy policy</a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;










function QEHBSLogoText() {
  return (
    <div className="flex items-end h-full gap-[2px]">
      {/* Q */}
      <svg viewBox="0 0 18 37" className="h-full w-auto overflow-visible" fill="currentColor">
        <path d="M14.9811 36.6683L9.75081 33.2312C9.15306 33.3931 8.53663 33.4741 7.90152 33.4741C5.33617 33.4741 3.3748 32.7144 2.01741 31.1951C0.67247 29.6758 0 27.4592 0 24.5452V8.64871C0 5.82185 0.691149 3.67368 2.07345 2.20421C3.4682 0.734736 5.47938 0 8.107 0C10.7346 0 12.7396 0.734736 14.1219 2.20421C15.5166 3.67368 16.214 5.82185 16.214 8.64871V24.5452C16.214 27.2599 15.6038 29.3957 14.3834 30.9523L17.204 32.7456L14.9811 36.6683ZM8.107 27.4218C8.58022 27.4218 8.91645 27.2475 9.1157 26.8988C9.3274 26.5501 9.45816 26.1205 9.50797 25.6099C9.57024 25.0993 9.60137 24.6074 9.60137 24.1342V8.76079C9.60137 8.06341 9.50175 7.44076 9.3025 6.89282C9.1157 6.33243 8.70475 6.05223 8.06964 6.05223C7.42207 6.05223 6.99867 6.3262 6.79942 6.87414C6.60017 7.40962 6.50054 8.03228 6.50054 8.74211V24.265C6.50054 24.7008 6.52545 25.1678 6.57526 25.6659C6.63753 26.1516 6.78074 26.5688 7.00489 26.9175C7.22905 27.2537 7.59642 27.4218 8.107 27.4218Z" />
      </svg>
      {/* E */}
      <svg viewBox="0 0 14 33" className="h-[88%] w-auto mb-[2px]" fill="currentColor">
        <path d="M0 32.8763V0H13.1505V6.35111H6.68734V12.7582H12.889V18.9412H6.68734V26.4692H13.5802V32.8763H0Z" />
      </svg>
      {/* H */}
      <svg viewBox="0 0 17 33" className="h-[88%] w-auto mb-[2px]" fill="currentColor">
        <path d="M0 32.8763V0H6.5379V11.7495H9.63873V0H16.1766V32.8763H9.63873V17.9699H6.5379V32.8763H0Z" />
      </svg>
      {/* B */}
      <svg viewBox="0 0 17 33" className="h-[88%] w-auto mb-[2px]" fill="currentColor">
        <path d="M0 32.8763V0H8.91022C11.3012 0 13.0384 0.585298 14.1219 1.75589C15.2177 2.91404 15.7657 4.83182 15.7657 7.50925V8.94759C15.7657 10.4918 15.4855 11.7433 14.9251 12.7022C14.3772 13.6611 13.5366 14.29 12.4033 14.5889C13.8853 14.9625 14.8753 15.8404 15.3734 17.2227C15.884 18.5925 16.1393 20.2675 16.1393 22.2475C16.1393 24.377 15.94 26.2388 15.5415 27.8328C15.143 29.4268 14.4207 30.6659 13.3747 31.55C12.3286 32.4342 10.8405 32.8763 8.91022 32.8763H0ZM6.42582 12.3847H7.77076C8.38097 12.3847 8.77324 12.148 8.94758 11.6748C9.12193 11.2016 9.2091 10.635 9.2091 9.97497V6.66866C9.2091 5.61014 8.74211 5.08088 7.80812 5.08088H6.42582V12.3847ZM7.07961 27.0856C8.78569 27.0856 9.63873 26.2761 9.63873 24.6572V20.5477C9.63873 19.6137 9.49552 18.879 9.2091 18.3435C8.93513 17.7955 8.4121 17.5216 7.64 17.5216H6.42582V27.0482C6.69979 27.0731 6.91772 27.0856 7.07961 27.0856Z" />
      </svg>
      {/* S */}
      <svg viewBox="0 0 17 34" className="h-[90%] w-auto mb-[2px]" fill="currentColor">
        <path d="M8.48059 33.4741C5.47938 33.4741 3.31254 32.7269 1.98005 31.2325C0.660017 29.7381 0 27.3596 0 24.0968V20.8839H6.50054V24.9935C6.50054 25.7531 6.61262 26.3509 6.83678 26.7867C7.07338 27.2101 7.47811 27.4218 8.05096 27.4218C8.64871 27.4218 9.05966 27.2475 9.28382 26.8988C9.52043 26.5501 9.63873 25.9773 9.63873 25.1803C9.63873 24.1716 9.53911 23.331 9.33986 22.6585C9.14061 21.9736 8.79192 21.326 8.29379 20.7158C7.80812 20.0932 7.12942 19.3709 6.2577 18.549L3.30631 15.747C1.1021 13.6673 0 11.2888 0 8.61135C0 5.80939 0.647563 3.67368 1.94269 2.20421C3.25027 0.734736 5.13692 0 7.60264 0C10.6163 0 12.752 0.803228 14.0098 2.40968C15.28 4.01614 15.9151 6.45696 15.9151 9.73213H9.22778V7.47189C9.22778 7.02358 9.09702 6.67489 8.8355 6.42582C8.58644 6.17676 8.24398 6.05223 7.80812 6.05223C7.28509 6.05223 6.89904 6.20167 6.64998 6.50054C6.41337 6.78697 6.29506 7.16056 6.29506 7.62133C6.29506 8.08209 6.41959 8.58022 6.66866 9.1157C6.91772 9.65119 7.40962 10.2676 8.14435 10.965L11.9363 14.6075C12.696 15.3298 13.3934 16.0957 14.0285 16.9051C14.6636 17.7021 15.1742 18.6361 15.5602 19.7071C15.9462 20.7656 16.1393 22.0608 16.1393 23.5925C16.1393 26.6809 15.5664 29.103 14.4207 30.8589C13.2875 32.6023 11.3075 33.4741 8.48059 33.4741Z" />
      </svg>
    </div>
  );
}

function OnlineLogoText() {
  return (
    <div className="flex items-center h-full gap-[1px]">
      {/* O */}
      <svg viewBox="0 0 11 22" className="h-full w-auto" fill="currentColor">
        <path d="M5.1044 21.0763C3.44998 21.0763 2.18368 20.5784 1.3055 19.5826C0.435168 18.5789 0 17.1323 0 15.2427V5.4102C0 3.63816 0.431248 2.29345 1.29374 1.37607C2.16408 0.458691 3.4343 0 5.1044 0C6.77451 0 8.04081 0.458691 8.90331 1.37607C9.77364 2.29345 10.2088 3.63816 10.2088 5.4102V15.2427C10.2088 17.1323 9.76972 18.5789 8.89154 19.5826C8.02121 20.5784 6.75883 21.0763 5.1044 21.0763ZM5.13969 17.2656C5.76696 17.2656 6.08059 16.6579 6.08059 15.4426V5.33963C6.08059 4.32032 5.7748 3.81066 5.16321 3.81066C4.47322 3.81066 4.12822 4.33208 4.12822 5.37492V15.4661C4.12822 16.1091 4.20663 16.5717 4.36344 16.854C4.52026 17.1284 4.77901 17.2656 5.13969 17.2656Z" />
      </svg>
      {/* N */}
      <svg viewBox="0 0 11 21" className="h-full w-auto" fill="currentColor">
        <path d="M0 20.6999V0H4.25759L6.16292 9.91478V0H10.1618V20.6999H6.11588L4.04589 10.3499V20.6999H0Z" />
      </svg>
      {/* L */}
      <svg viewBox="0 0 9 21" className="h-full w-auto" fill="currentColor">
        <path d="M0 20.6999V0H4.13998V17.1715H8.39757V20.6999H0Z" />
      </svg>
      {/* I */}
      <svg viewBox="0 0 4 21" className="h-full w-auto" fill="currentColor">
        <path d="M0 20.6999V0H3.99884V20.6999H0Z" />
      </svg>
      {/* N */}
      <svg viewBox="0 0 11 21" className="h-full w-auto" fill="currentColor">
        <path d="M0 20.6999V0H4.25759L6.16292 9.91478V0H10.1618V20.6999H6.11588L4.04589 10.3499V20.6999H0Z" />
      </svg>
      {/* E */}
      <svg viewBox="0 0 9 21" className="h-full w-auto" fill="currentColor">
        <path d="M0 20.6999V0H8.27996V3.99884H4.21055V8.03297H8.1153V11.926H4.21055V16.6658H8.55047V20.6999H0Z" />
      </svg>
    </div>
  );
}