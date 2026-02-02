'use client';

import React from 'react';
import Link from 'next/link';

export default function ProfileSettingsPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display antialiased selection:bg-primary/30 selection:text-white flex h-screen w-full overflow-hidden">
      
      {/* Sidebar Navigation - Simplified for brevity (mock reuse) */}
      <div className="w-20 md:w-64 flex-shrink-0 flex flex-col justify-between border-r border-slate-200 dark:border-slate-800 bg-surface-light dark:bg-surface-dark transition-all duration-300">
        <div className="flex flex-col gap-6 p-4">
          {/* Logo Area */}
          <div className="flex items-center gap-3 px-2">
            <Link href="/" className="h-10 w-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-white" style={{fontSize: '24px'}}>chat_bubble</span>
            </Link>
            <div className="hidden md:flex flex-col">
              <h1 className="text-base font-bold leading-none">TTChat</h1>
              <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">Tin nhắn nội bộ</p>
            </div>
          </div>
          {/* Navigation Items */}
          <nav className="flex flex-col gap-2 mt-4">
            <Link href="/" className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors group">
              <span className="material-symbols-outlined group-hover:text-primary transition-colors">chat</span>
              <span className="hidden md:block text-sm font-medium">Trò chuyện</span>
            </Link>
            <a className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors group" href="#">
              <span className="material-symbols-outlined group-hover:text-primary transition-colors">group</span>
              <span className="hidden md:block text-sm font-medium">Đội nhóm</span>
            </a>
            <a className="flex items-center gap-3 px-3 py-3 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors group" href="#">
              <span className="material-symbols-outlined group-hover:text-primary transition-colors">folder_open</span>
              <span className="hidden md:block text-sm font-medium">Tệp tin</span>
            </a>
            <div className="my-2 border-t border-slate-200 dark:border-slate-800"></div>
            <a className="flex items-center gap-3 px-3 py-3 rounded-lg bg-primary/10 text-primary dark:text-white dark:bg-white/10" href="#">
              <span className="material-symbols-outlined text-primary dark:text-white">settings</span>
              <span className="hidden md:block text-sm font-medium">Cài đặt</span>
            </a>
          </nav>
        </div>
        {/* User Profile Snippet (Bottom Sidebar) */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="h-10 w-10 rounded-full bg-cover bg-center" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAbgJb1ilBpzApnJftUUB81nq0bLYET7LJ8RE36H1D9v545coYPDEAPw1JMHHuuXeb1L6fao-coCQ9okEqlbC5VUmOh9A0T4EhqkFfMEjio-wG68jqMR2URsqRa1oELkOFUf794PzL7iDqx1qXrINilu-4EN4eZgXJ-dLi0wLpHKjJkxsk1UjchvEogZivDU8hiN9ImF4W7SSWm_pjMAGUjE8Wxnl27JvE1vbzWfmpoXMnzpQJD8XMqK9A2lxhY4Qm_POmvqO5HqTM')"}}></div>
              <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-surface-light dark:border-surface-dark"></div>
            </div>
            <div className="hidden md:flex flex-col overflow-hidden">
              <p className="text-sm font-semibold truncate text-slate-900 dark:text-white">Alex Johnson</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">alex@ttchat.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark scroll-smooth">
        <div className="max-w-[1200px] mx-auto p-6 md:p-10 lg:p-14">
            
            {/* Breadcrumbs & Header */}
            <div className="flex flex-col gap-6 mb-10">
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <a className="hover:text-primary transition-colors" href="#">Cài đặt</a>
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                    <span className="text-slate-900 dark:text-white font-medium">Hồ sơ</span>
                </div>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Cài đặt hồ sơ</h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">Quản lý thông tin cá nhân và tùy chọn tài khoản của bạn.</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer">
                            Xem hồ sơ công khai
                        </button>
                    </div>
                </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left Column: Identity Card */}
                <div className="lg:col-span-4 flex flex-col gap-6">
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                        {/* Banner */}
                        <div className="h-32 w-full bg-gradient-to-r from-blue-900 to-indigo-900 relative">
                             <div className="absolute inset-0 opacity-10" style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')"}}></div>
                        </div>
                        
                        {/* Profile Info */}
                        <div className="px-6 pb-8 relative">
                            <div className="flex justify-between items-end -mt-12 mb-4">
                                <div className="relative group">
                                    <div className="h-24 w-24 rounded-full border-4 border-surface-light dark:border-surface-dark bg-slate-800 bg-cover bg-center shadow-md" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC-1uNkEgZbQRb4I5b-Z9owR8ugYembnCp7UHzmil1Po5Xp1YFPIBeWEoAM47kkrNVWJ6M2pkXOjK-5RVANQDsB5MxGRFOh0QffZ8MMIChBb6ksY69FDC1qa_IXqP-GDWEZhlU1S4ULrjfQWfaYQxWudq74W2LO4HQUNOy1TK9hJL35-sIFo0279KMcbuQNdsQvV5jGR7HfWEBtuUNIPU1gdOL7QSLgNhr4T1EhLwNnG0xRGzVQshcOQewVt8gubeTc5KejNVbV-hY')"}}></div>
                                    <button className="absolute bottom-0 right-0 p-2 bg-primary rounded-full text-white hover:bg-primary/90 transition-colors shadow-lg border-2 border-surface-light dark:border-surface-dark cursor-pointer">
                                        <span className="material-symbols-outlined text-[16px] block">edit</span>
                                    </button>
                                </div>
                                <div className="bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-sm font-semibold border border-green-500/20 flex items-center gap-1.5 mb-2">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                    Trực tuyến
                                </div>
                            </div>
                            
                            <div className="flex flex-col gap-1 text-center sm:text-left">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Alex Johnson</h3>
                                <p className="text-primary font-medium">Senior Product Designer</p>
                                <div className="flex items-center gap-2 mt-1 text-slate-500 dark:text-slate-400 text-sm justify-center sm:justify-start">
                                    <span className="material-symbols-outlined text-[16px]">location_on</span>
                                    <span>San Francisco, CA</span>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-4">
                                <label className="flex flex-col gap-2">
                                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Trạng thái hiện tại</span>
                                    <div className="relative">
                                        <input 
                                            className="w-full bg-slate-50 dark:bg-[#15102a] border border-slate-200 dark:border-slate-700 rounded-lg py-2.5 pl-3 pr-10 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" 
                                            placeholder="Bạn đang nghĩ gì?" 
                                            type="text" 
                                            defaultValue="Đang chuẩn bị cho sự kiện ra mắt Q4 🚀"
                                        />
                                        <span className="material-symbols-outlined absolute right-3 top-2.5 text-slate-400 cursor-pointer hover:text-primary transition-colors">sentiment_satisfied</span>
                                    </div>
                                </label>
                            </div>

                            <div className="mt-6 grid grid-cols-2 gap-4">
                                <div className="bg-slate-50 dark:bg-[#15102a] rounded-lg p-3 text-center border border-slate-200 dark:border-slate-700/50">
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white">2.4k</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide font-semibold mt-1">Tin nhắn</p>
                                </div>
                                <div className="bg-slate-50 dark:bg-[#15102a] rounded-lg p-3 text-center border border-slate-200 dark:border-slate-700/50">
                                    <p className="text-2xl font-bold text-slate-900 dark:text-white">14</p>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide font-semibold mt-1">Dự án</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Settings Form */}
                <div className="lg:col-span-8">
                    <div className="bg-surface-light dark:bg-surface-dark rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
                        {/* Tabs */}
                        <div className="flex items-center gap-1 p-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
                            <button className="px-4 py-2 text-sm font-medium text-primary bg-primary/10 rounded-lg whitespace-nowrap cursor-pointer">Thông tin chung</button>
                            <button className="px-4 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg transition-colors whitespace-nowrap cursor-pointer">Thông báo</button>
                            <button className="px-4 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg transition-colors whitespace-nowrap cursor-pointer">Mật khẩu & Bảo mật</button>
                            <button className="px-4 py-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 rounded-lg transition-colors whitespace-nowrap cursor-pointer">Thanh toán</button>
                        </div>

                        {/* Form Content */}
                        <div className="p-6 md:p-8 space-y-8">
                            
                            {/* Personal Info Section */}
                            <section>
                                <div className="flex items-center gap-2 mb-6">
                                    <span className="material-symbols-outlined text-primary">person</span>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Thông tin cá nhân</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Tên</label>
                                        <input className="w-full bg-slate-50 dark:bg-[#15102a] border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" type="text" defaultValue="Alex"/>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Họ</label>
                                        <input className="w-full bg-slate-50 dark:bg-[#15102a] border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" type="text" defaultValue="Johnson"/>
                                    </div>
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Giới thiệu</label>
                                        <textarea className="w-full bg-slate-50 dark:bg-[#15102a] border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none" placeholder="Viết một đoạn giới thiệu ngắn..." rows={3} defaultValue="Senior Product Designer with 5+ years of experience in SaaS products. Love coffee and code."></textarea>
                                        <p className="text-xs text-slate-500 dark:text-slate-500 text-right">Còn lại 250 ký tự</p>
                                    </div>
                                </div>
                            </section>

                            <div className="border-t border-slate-200 dark:border-slate-800"></div>

                            {/* Contact Section */}
                            <section>
                                <div className="flex items-center gap-2 mb-6">
                                    <span className="material-symbols-outlined text-primary">contact_mail</span>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Liên hệ & Vai trò</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Địa chỉ Email</label>
                                        <div className="relative">
                                            <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[20px]">mail</span>
                                            <input className="w-full bg-slate-100 dark:bg-[#110d24] border border-slate-200 dark:border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-slate-500 dark:text-slate-400 cursor-not-allowed outline-none" disabled type="email" defaultValue="alex.johnson@ttchat.com"/>
                                        </div>
                                        <p className="text-xs text-slate-500">Liên hệ admin để thay đổi email.</p>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Số điện thoại</label>
                                        <div className="relative">
                                            <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[20px]">call</span>
                                            <input className="w-full bg-slate-50 dark:bg-[#15102a] border border-slate-200 dark:border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" type="tel" defaultValue="+1 (555) 000-0000"/>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Chức danh</label>
                                        <input className="w-full bg-slate-50 dark:bg-[#15102a] border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none" type="text" defaultValue="Senior Product Designer"/>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Múi giờ</label>
                                        <div className="relative">
                                            <select className="w-full bg-slate-50 dark:bg-[#15102a] border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none appearance-none cursor-pointer">
                                                <option>(GMT-08:00) Pacific Time (US & Canada)</option>
                                                <option>(GMT-05:00) Eastern Time (US & Canada)</option>
                                                <option>(GMT+00:00) London</option>
                                                <option>(GMT+07:00) Bangkok, Hanoi, Jakarta</option>
                                            </select>
                                            <span className="material-symbols-outlined absolute right-3 top-3 text-slate-400 pointer-events-none text-[20px]">expand_more</span>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Action Buttons */}
                            <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-end gap-3">
                                <Link href="/" className="w-full sm:w-auto">
                                    <button className="w-full px-6 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer">
                                        Hủy
                                    </button>
                                </Link>
                                <button className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/25 transition-all transform active:scale-95 flex items-center justify-center gap-2 cursor-pointer">
                                    <span className="material-symbols-outlined text-[18px]">save</span>
                                    Lưu thay đổi
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="mt-12 text-center text-sm text-slate-500 dark:text-slate-600 pb-6">
                 © 2026 TTChat. Bảo lưu mọi quyền.
            </div>
        </div>
      </main>
    </div>
  );
}
