'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function ProfileSetupPage() {
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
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
          <span className="hidden sm:block text-sm text-slate-500 dark:text-slate-400">Đã hoàn tất đăng ký?</span>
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
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1">Thiết lập hồ sơ</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">Hãy cho mọi người biết bạn là ai.</p>
              </div>
              
              <div className="text-right">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">Bước 2 trên 2</span>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Thông tin cá nhân</p>
              </div>
            </div>
            
            <div className="h-1.5 w-full bg-gray-200 dark:bg-surface-border rounded-full overflow-hidden">
              <div className="h-full bg-primary w-full rounded-full shadow-[0_0_10px_rgba(55,19,236,0.5)] transition-all duration-500"></div>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white dark:bg-surface-dark border border-gray-200 dark:border-surface-border rounded-2xl shadow-xl p-6 sm:p-8">
            <form className="flex flex-col gap-8">
              
              {/* Avatar Upload Section */}
              <div className="flex flex-col items-center gap-4">
                <div className="relative group">
                    <div className="w-28 h-28 rounded-full border-4 border-gray-100 dark:border-[#292348] overflow-hidden bg-gray-50 dark:bg-input-bg flex items-center justify-center relative">
                        {avatarPreview ? (
                             <img src={avatarPreview} alt="Avatar Preview" className="w-full h-full object-cover" />
                        ) : (
                             <span className="material-symbols-outlined text-4xl text-slate-300 dark:text-slate-600">person</span>
                        )}
                        
                        <label className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                            <span className="material-symbols-outlined text-white">photo_camera</span>
                            <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                        </label>
                    </div>
                </div>
                <div className="text-center">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">Ảnh đại diện</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Định dạng JPG, PNG hoặc GIF. Tối đa 2MB.</p>
                </div>
              </div>

              {/* Personal Info Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="flex flex-col gap-2 md:col-span-2">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Họ và tên</span>
                  <div className="relative">
                    <input 
                      className="w-full h-12 px-4 rounded-lg bg-gray-50 dark:bg-input-bg border border-gray-300 dark:border-surface-border focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-white placeholder-slate-400 transition-all outline-none" 
                      placeholder="Nguyễn Văn A" 
                      type="text"
                    />
                    <span className="material-symbols-outlined absolute right-3 top-3 text-slate-400 text-[20px] pointer-events-none">badge</span>
                  </div>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Phòng ban</span>
                  <div className="relative">
                    <select className="w-full h-12 px-4 rounded-lg bg-gray-50 dark:bg-input-bg border border-gray-300 dark:border-surface-border focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-white transition-all outline-none appearance-none cursor-pointer">
                        <option value="" disabled selected>Chọn phòng ban</option>
                        <option value="engineering">Kỹ thuật (Engineering)</option>
                        <option value="design">Thiết kế (Design)</option>
                        <option value="marketing">Marketing</option>
                        <option value="hr">Nhân sự (HR)</option>
                        <option value="sales">Kinh doanh (Sales)</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-3 text-slate-400 text-[20px] pointer-events-none">expand_more</span>
                  </div>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">Vai trò / Chức vụ</span>
                  <div className="relative">
                    <input 
                      className="w-full h-12 px-4 rounded-lg bg-gray-50 dark:bg-input-bg border border-gray-300 dark:border-surface-border focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-white placeholder-slate-400 transition-all outline-none" 
                      placeholder="Ví dụ: Frontend Developer" 
                      type="text"
                    />
                    <span className="material-symbols-outlined absolute right-3 top-3 text-slate-400 text-[20px] pointer-events-none">work</span>
                  </div>
                </label>
              </div>

              {/* Preferences Toggles */}
              <div className="border-t border-gray-200 dark:border-surface-border/50 pt-6 flex flex-col gap-5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Cài đặt cơ bản</h3>
                
                <div className="flex items-center justify-between">
                    <div className="flex gap-3 items-center">
                         <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                             <span className="material-symbols-outlined">notifications</span>
                         </div>
                         <div className="flex flex-col">
                             <span className="text-sm font-bold text-slate-900 dark:text-white">Thông báo</span>
                             <span className="text-xs text-slate-500 dark:text-slate-400">Nhận thông báo về tin nhắn mới</span>
                         </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer"/>
                        <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex gap-3 items-center">
                         <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500">
                             <span className="material-symbols-outlined">dark_mode</span>
                         </div>
                         <div className="flex flex-col">
                             <span className="text-sm font-bold text-slate-900 dark:text-white">Giao diện tối</span>
                             <span className="text-xs text-slate-500 dark:text-slate-400">Giảm mỏi mắt trong điều kiện thiếu sáng</span>
                         </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer"/>
                        <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-4 mt-2">
                <Link href="/auth/register" className="w-full sm:w-auto">
                    <button className="w-full sm:w-auto px-6 py-3 rounded-lg border border-gray-200 dark:border-surface-border text-slate-700 dark:text-slate-300 font-semibold hover:bg-gray-50 dark:hover:bg-[#2a2445] transition-colors cursor-pointer">
                        Quay lại
                    </button>
                </Link>
                <Link href="/" className="w-full sm:flex-1">
                    <button className="w-full px-6 py-3 rounded-lg bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/25 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer">
                        Hoàn tất đăng ký
                        <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                    </button>
                </Link>
              </div>

            </form>
          </div>

          {/* Footer Text */}
          <p className="text-center text-xs text-slate-400 dark:text-slate-500">
             Bằng việc hoàn tất đăng ký, bạn đồng ý với <a href="#" className="text-primary hover:underline">Điều khoản dịch vụ</a> và <a href="#" className="text-primary hover:underline">Chính sách bảo mật</a> của chúng tôi.
          </p>

        </div>
      </main>
    </div>
  );
}
