'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ email, password, rememberMe });
    // TODO: Call API login
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark min-h-screen flex flex-col relative overflow-hidden group/design-root">
      {/* Ambient Background Gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Main dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e1b4b] via-[#131022] to-[#0f0c1d]"></div>
        {/* Decorative glow effects */}
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[100px]"></div>
      </div>

      {/* Layout Container */}
      <div className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Login Card */}
        <div className="w-full max-w-[480px] bg-[#1a1625] border border-[#3b3267]/60 rounded-xl shadow-2xl backdrop-blur-sm flex flex-col">
          <div className="px-6 py-10 sm:px-10 flex flex-col h-full">
            
            {/* Logo Area */}
            <div className="flex flex-col items-center justify-center mb-8">
              <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-4 text-primary border border-primary/20">
                <span className="material-symbols-outlined !text-[32px]">forum</span>
              </div>
              <h2 className="text-white tracking-tight text-[28px] font-bold leading-tight text-center">
                Chào mừng trở lại
              </h2>
              <p className="text-[#9b92c9] text-base font-normal leading-normal text-center pt-2">
                Đăng nhập vào TTChat
              </p>
            </div>

            {/* Form Inputs */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              
              {/* Email Field */}
              <label className="flex flex-col w-full">
                <p className="text-white text-base font-medium leading-normal pb-2">Địa chỉ Email</p>
                <div className="flex w-full items-stretch rounded-lg group">
                  <input
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-1 focus:ring-cyan-400 border border-[#3b3267] bg-[#1e1933] focus:border-cyan-400 h-14 placeholder:text-[#9b92c9] p-[15px] rounded-r-none border-r-0 pr-2 text-base font-normal leading-normal transition-colors"
                    placeholder="ten@vídu.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <div className="text-[#9b92c9] flex border border-[#3b3267] bg-[#1e1933] items-center justify-center pr-[15px] rounded-r-lg border-l-0 group-focus-within:border-cyan-400 group-focus-within:border-l-0 transition-colors">
                    <span className="material-symbols-outlined text-[24px]">mail</span>
                  </div>
                </div>
              </label>

              {/* Password Field */}
              <label className="flex flex-col w-full">
                <p className="text-white text-base font-medium leading-normal pb-2">Mật khẩu</p>
                <div className="flex w-full items-stretch rounded-lg group">
                  <input
                    className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-1 focus:ring-cyan-400 border border-[#3b3267] bg-[#1e1933] focus:border-cyan-400 h-14 placeholder:text-[#9b92c9] p-[15px] rounded-r-none border-r-0 pr-2 text-base font-normal leading-normal transition-colors"
                    placeholder="Nhập mật khẩu của bạn"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <div 
                    className="text-[#9b92c9] flex border border-[#3b3267] bg-[#1e1933] items-center justify-center pr-[15px] rounded-r-lg border-l-0 cursor-pointer hover:text-white group-focus-within:border-cyan-400 group-focus-within:border-l-0 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <span className="material-symbols-outlined text-[24px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </div>
                </div>
              </label>

              {/* Remember Me & Forgot Password */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    className="form-checkbox w-5 h-5 rounded border-[#3b3267] bg-[#1e1933] text-primary focus:ring-offset-[#1a1625] focus:ring-2 focus:ring-primary/50 transition-all"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span className="text-[#9b92c9] text-base font-normal select-none">Ghi nhớ đăng nhập</span>
                </label>
                <Link 
                  href="/auth/resetpass" 
                  className="text-base font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Quên mật khẩu?
                </Link>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full bg-primary hover:bg-[#2f10cb] active:bg-[#280eb0] text-white text-base font-bold h-14 rounded-lg transition-all duration-200 shadow-lg shadow-indigo-900/40 flex items-center justify-center gap-2 cursor-pointer"
                >
                  Đăng nhập
                </button>
              </div>

              {/* Footer Link */}
              <div className="flex justify-center pt-2">
                <p className="text-[#9b92c9] text-base">
                  Chưa có tài khoản?
                  <Link 
                    href="/auth/register" 
                    className="font-bold text-white hover:text-cyan-400 transition-colors ml-1"
                  >
                    Đăng ký
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
