'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    // TODO: Call API register (real implementation later)
    
    // Navigate to Step 2
    router.push('/auth/setup');
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-white transition-colors duration-200 min-h-screen flex flex-col">
      {/* Top Navigation */}
      <header className="w-full flex items-center justify-between px-6 py-4 lg:px-10 border-b border-gray-200 dark:border-surface-border bg-transparent absolute top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded bg-primary text-white">
            <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">TTChat</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:block text-sm text-slate-500 dark:text-slate-400">Đã có tài khoản?</span>
          <Link 
            href="/auth/login"
            className="px-5 py-2.5 rounded-lg bg-white dark:bg-surface-dark border border-gray-200 dark:border-surface-border hover:bg-gray-50 dark:hover:bg-[#2a2445] text-sm font-semibold transition-colors duration-200"
          >
            Đăng nhập
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
        {/* Abstract Background Decorative Elements */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        {/* Central Card Container */}
        <div className="w-full max-w-[640px] flex flex-col gap-6 relative z-0 mt-16 sm:mt-0">
          
          {/* Progress Stepper */}
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1">Tạo tài khoản mới</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">Tham gia cùng đội ngũ và bắt đầu trò chuyện ngay.</p>
              </div>
              
              <div className="text-right">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">Bước 1 trên 2</span>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Thông tin tài khoản</p>
              </div>
            </div>
            
            <div className="h-1.5 w-full bg-gray-200 dark:bg-surface-border rounded-full overflow-hidden">
              <div className="h-full bg-primary w-1/2 rounded-full shadow-[0_0_10px_rgba(55,19,236,0.5)]"></div>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white dark:bg-surface-dark border border-gray-200 dark:border-surface-border rounded-2xl shadow-xl p-6 sm:p-8">
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              
              {/* Identity Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Tên đăng nhập</span>
                  <div className="relative">
                    <input 
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      className="w-full h-12 px-4 rounded-lg bg-gray-50 dark:bg-input-bg border border-gray-300 dark:border-surface-border focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-white placeholder-slate-400 transition-all outline-none" 
                      placeholder="tendangnhap" 
                      type="text"
                    />
                    <span className="material-symbols-outlined absolute right-3 top-3 text-slate-400 text-[20px] pointer-events-none">person</span>
                  </div>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Địa chỉ Email</span>
                  <div className="relative">
                    <input 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full h-12 px-4 rounded-lg bg-gray-50 dark:bg-input-bg border border-gray-300 dark:border-surface-border focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-white placeholder-slate-400 transition-all outline-none" 
                      placeholder="ten@vidu.com" 
                      type="email"
                    />
                    <span className="material-symbols-outlined absolute right-3 top-3 text-slate-400 text-[20px] pointer-events-none">mail</span>
                  </div>
                </label>
              </div>

              {/* Divider */}
              <div className="h-px bg-gray-100 dark:bg-surface-border w-full"></div>

              {/* Security Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Mật khẩu</span>
                  <div className="relative group">
                    <input 
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full h-12 px-4 rounded-lg bg-gray-50 dark:bg-input-bg border border-gray-300 dark:border-surface-border focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-white placeholder-slate-400 transition-all outline-none" 
                      placeholder="••••••••" 
                      type={showPassword ? "text" : "password"}
                    />
                    <span 
                      className="material-symbols-outlined absolute right-3 top-3 text-slate-400 group-hover:text-slate-300 cursor-pointer text-[20px] transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? 'visibility' : 'visibility_off'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-500">Tối thiểu 8 ký tự</p>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Xác nhận mật khẩu</span>
                  <div className="relative">
                    <input 
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="w-full h-12 px-4 rounded-lg bg-gray-50 dark:bg-input-bg border border-gray-300 dark:border-surface-border focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-white placeholder-slate-400 transition-all outline-none" 
                      placeholder="••••••••" 
                      type="password"
                    />
                    {/* Chỉ hiện dấu tích xanh khi confirm password khớp với password và không rỗng */}
                    {formData.confirmPassword && formData.password === formData.confirmPassword && (
                      <span className="material-symbols-outlined absolute right-3 top-3 text-green-500 text-[20px] pointer-events-none">
                        check_circle
                      </span>
                    )}
                  </div>
                </label>
              </div>

              {/* Actions */}
              <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 mt-4 pt-2">
                <Link href="/" className="text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-white transition-colors">
                  Về trang chủ
                </Link>
                <button 
                  type="submit"
                  className="w-full sm:w-auto h-12 px-8 bg-primary hover:bg-[#2c0fb8] text-white text-sm font-bold rounded-lg shadow-lg shadow-primary/30 transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Tiếp tục bước sau</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </form>
          </div>

          {/* Secure Badge */}
          <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-600">
            <span className="material-symbols-outlined text-[16px]">lock</span>
            <span className="text-xs font-medium">Dữ liệu của bạn được mã hóa và bảo mật</span>
          </div>
        </div>
      </main>
    </div>
  );
}
