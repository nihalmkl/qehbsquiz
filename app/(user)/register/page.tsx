
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { User, Lock, Eye, EyeOff, Mail, PartyPopperIcon, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const SignUp = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    dob: '',
    password: ''
  });

  const isFormValid = 
    formData.username.trim() !== '' && 
    formData.email.trim() !== '' && 
    formData.dob.trim() !== '' && 
    formData.password.trim() !== '';

  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.type === 'text' && e.target.placeholder === 'Username' ? 'username' : e.target.type === 'email' ? 'email' : e.target.type === 'password' || (e.target.type === 'text' && e.target.placeholder === '**********') ? 'password' : 'dob']: e.target.value });
    
  };

  const handleChangeByName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  // Handle Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Registration failed');
      }

     
      router.push('/');
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full font-sans">
    
      <div
        className="hidden lg:flex w-1/2 flex-col justify-center items-center relative p-12 bg-cover bg-center"
        style={{
          backgroundImage: "url('/loginbackground.png')",
          filter: "brightness(1.13)",
        }}
      >
        <div className="flex flex-col items-center max-w-lg text-center">
          <div className="relative w-64 h-56 mb-6">
            {/* Avatars */}
            <div className="absolute top-0 left-2 z-10">
              <div className="w-28 h-28 rounded-full overflow-hidden shadow-xl">
                <Image src="/avatar1.png" alt="Avatar 1" width={80} height={80} className="object-cover w-full h-full" />
              </div>
            </div>
            <div className="absolute top-4 right-1 z-20">
              <div className="w-22 h-22 rounded-full overflow-hidden shadow-xl">
                <Image src="/avatar2.png" alt="Avatar 2" width={80} height={80} className="object-cover w-full h-full" />
              </div>
            </div>
            <div className="absolute top-[45%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-35">
              <div className="bg-[#f4f3f9]/60 px-4 py-2 rounded-full border border-1 border-white shadow-lg -rotate-13">
                 <span className="text-gray-900 font-extrabold text-md tracking-wide">Hello Dear!</span>
              </div>
            </div>
            <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 z-37">
              <div className="w-26 h-26 rounded-full overflow-hidden shadow-xl">
                <Image src="/avatar3.png" alt="Avatar 3" width={96} height={96} className="object-cover w-full h-full" />
              </div>
            </div>
          </div>

          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            Let’s Get You Ready <br /> for the Quiz!
          </h1>
          <p className="text-gray-600 text-base leading-relaxed">
            Get ready to challenge yourself! This quiz is designed to test your knowledge, boost your confidence, and make learning fun. Take a deep breath and let’s begin! 🚀
          </p>
        </div>

        <div className="absolute bottom-6 w-full flex justify-between px-12 text-sm text-gray-500">
          <p>© 2025 QEHBS All rights reserved</p>
          <a href="#" className="hover:underline">Help?</a>
        </div>
      </div>

      {/* --- Right Side (Form) --- */}
      <div className="w-full lg:w-1/2 flex justify-center items-center bg-gray-50 p-4">
        <div className="bg-white p-10 rounded-[2rem] shadow-xl w-full max-w-md">
          
          <div className="text-center mb-6">
            <div className="flex justify-center items-center gap-2 mb-3">
              <div className="h-10 w-10 flex items-center justify-center">
                <img src="/logo.png" alt="logo" className="w-full h-full object-contain" />
              </div>
              <h2 className="text-2xl font-black tracking-tight text-gray-900">QEHBS ONLINE</h2>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-1">Signup your account</h3>
            <p className="text-gray-500 text-sm">
              Signup to your account and get start your quiz, meetings and exams reports
            </p>
          </div>

          {/* Error Message Display */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-500 text-sm rounded-lg text-center font-medium border border-red-100">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Username */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                <User size={18} />
              </div>
              <input
                name="username"
                value={formData.username}
                onChange={handleChangeByName}
                type="text"
                placeholder="Username"
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0082b4] focus:border-transparent transition-all text-gray-900 placeholder-gray-400 font-medium"
                required
              />
            </div>

            {/* Email */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                <Mail size={18} />
              </div>
              <input
                name="email"
                value={formData.email}
                onChange={handleChangeByName}
                type="email"
                placeholder="Email Address"
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0082b4] focus:border-transparent transition-all text-gray-900 placeholder-gray-400 font-medium"
                required
              />
            </div>

            {/* Date of Birth */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                <PartyPopperIcon size={18} /> 
              </div>
              <input
                name="dob"
                value={formData.dob}
                onChange={handleChangeByName}
                type="text" 
                placeholder="Date of Birth"
                onFocus={(e) => (e.target.type = "date")}
                onBlur={(e) => (e.target.type = "text")}
                className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0082b4] focus:border-transparent transition-all text-gray-900 placeholder-gray-400 font-medium"
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                <Lock size={18} />
              </div>
              <input
                name="password"
                value={formData.password}
                onChange={handleChangeByName}
                type={showPassword ? 'text' : 'password'}
                placeholder="**********"
                className="w-full pl-11 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0082b4] focus:border-transparent transition-all text-gray-900 placeholder-gray-400 font-medium"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              disabled={!isFormValid || loading} 
              className={`
                w-full font-bold py-3 rounded-xl transition-all shadow-md mt-4 flex justify-center items-center gap-2
                ${isFormValid && !loading
                  ? "bg-[#0082b4] hover:bg-[#006e96] text-white cursor-pointer shadow-md"  
                  : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"          
                }
              `}
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : "Sign Up"}
            </button>


            <p className="text-center text-sm text-gray-900 mt-6 font-medium">
              Have an account?{' '}
              <Link href="/login" className="text-[#0082b4] font-bold hover:underline">
                Sign in
              </Link>
            </p>

          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;