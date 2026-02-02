'use client';

import React from 'react';
import Link from 'next/link';

export default function AccountSettingsPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-hidden h-screen flex selection:bg-primary selection:text-white">
      
      {/* Sidebar Navigation */}
      <aside className="w-20 lg:w-72 flex-shrink-0 flex flex-col border-r border-[#3b3267] bg-[#0f0c1d] transition-all duration-300">
        {/* Brand */}
        <div className="h-20 flex items-center px-4 lg:px-8 border-b border-[#3b3267]/30">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-white shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-[24px]">chat_bubble</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight hidden lg:block text-white">TTChat</h1>
          </Link>
        </div>
        
        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-2">
          {/* Active Item */}
          <Link href="/settings/account" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white group transition-colors">
            <span className="material-symbols-outlined text-[24px]">person</span>
            <span className="text-sm font-medium hidden lg:block">Tài khoản của tôi</span>
          </Link>
          
          {/* Inactive Items */}
          <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#9b92c9] hover:bg-[#1e1b2e] hover:text-white transition-colors group" href="#">
            <span className="material-symbols-outlined text-[24px]">palette</span>
            <span className="text-sm font-medium hidden lg:block">Giao diện</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#9b92c9] hover:bg-[#1e1b2e] hover:text-white transition-colors group" href="#">
            <span className="material-symbols-outlined text-[24px]">notifications</span>
            <span className="text-sm font-medium hidden lg:block">Thông báo</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#9b92c9] hover:bg-[#1e1b2e] hover:text-white transition-colors group" href="#">
            <span className="material-symbols-outlined text-[24px]">shield</span>
            <span className="text-sm font-medium hidden lg:block">Quyền riêng tư & An toàn</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#9b92c9] hover:bg-[#1e1b2e] hover:text-white transition-colors group" href="#">
            <span className="material-symbols-outlined text-[24px]">language</span>
            <span className="text-sm font-medium hidden lg:block">Ngôn ngữ</span>
          </a>
          
          <div className="my-2 border-t border-[#3b3267]/30 mx-4"></div>
          
          <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#9b92c9] hover:bg-[#1e1b2e] hover:text-white transition-colors group" href="#">
            <span className="material-symbols-outlined text-[24px]">help</span>
            <span className="text-sm font-medium hidden lg:block">Trung tâm trợ giúp</span>
          </a>
        </nav>
        
        {/* Sidebar Footer */}
        <div className="p-4 border-t border-[#3b3267]/30 hidden lg:block">
          <div className="bg-[#1e1b2e] rounded-xl p-4 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white">Hệ thống</span>
              <span className="text-xs text-[#9b92c9]">Hoạt động bình thường</span>
            </div>
          </div>
          <p className="text-xs text-center text-[#9b92c9] mt-4">v2.0.1 (Build 4920)</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-light dark:bg-background-dark relative">
        
        {/* Header */}
        <header className="h-20 flex-shrink-0 border-b border-[#3b3267]/30 flex items-center justify-between px-8 bg-background-light/50 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Cài đặt tài khoản</h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-[#9b92c9] hover:text-primary hover:bg-[#1e1b2e] transition-colors relative cursor-pointer">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-background-dark"></span>
            </button>
            <div className="h-8 w-[1px] bg-[#3b3267]/50"></div>
            <Link href="/auth/login">
                <button className="px-4 py-2 bg-[#1e1b2e] border border-[#3b3267] rounded-lg text-sm font-medium text-white hover:bg-[#292348] transition-colors cursor-pointer">
                    Đăng xuất
                </button>
            </Link>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-[1000px] mx-auto flex flex-col gap-8">
            
            {/* Profile Header Section */}
            <section className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between p-6 bg-[#1e1b2e] border border-[#3b3267] rounded-2xl shadow-sm">
                <div className="flex items-center gap-5">
                  <div className="relative group cursor-pointer">
                    <div 
                        className="w-24 h-24 rounded-full bg-cover bg-center border-4 border-[#3b3267]/50" 
                        style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAXb-ZWEDQA2v5bcrdlagegPCMn8XXMIEOLqgD6dsrTvqbJBwnWm-AG-636mMcbE6VDBxdq7JyJ2chpaeHHoS8RDCnUrB0DkkEKpTqPopJYiPrrgmM-7B2d8pAZYyPVsazRnBACYQCoenFsuZ-BLvpsZ17QYD_cQSqYCfBkdDz4Bcjid7svIGl8oXkeAosT4kxrIPQKnron_vocOWaWDtY3SDVSXhQUDsZF3_t-oACRnrZybnX84F8pe4MKovF76FWEJEDdtavhsE0')"}}
                    ></div>
                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="material-symbols-outlined text-white">photo_camera</span>
                    </div>
                    <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 border-4 border-[#1e1b2e] rounded-full"></div>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-2xl font-bold text-white">Alex Doe</h3>
                    <p className="text-[#9b92c9]">@alexdoe • Product Designer</p>
                    <div className="flex gap-2 mt-2">
                       <span className="px-2 py-0.5 rounded text-xs font-medium bg-primary/20 text-primary border border-primary/20">Thành viên Pro</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <Link href="/settings/profile" className="flex-1 md:flex-none">
                        <button className="w-full px-5 py-2.5 bg-[#3b3267]/50 hover:bg-[#3b3267] text-white text-sm font-bold rounded-lg transition-colors cursor-pointer">
                            Xem hồ sơ
                        </button>
                    </Link>
                    <button className="flex-1 md:flex-none px-5 py-2.5 bg-primary hover:bg-primary/90 text-white text-sm font-bold rounded-lg transition-colors shadow-lg shadow-primary/20 cursor-pointer">
                        Tải ảnh mới
                    </button>
                </div>
              </div>
            </section>

            {/* Forms Section */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column: Personal Info */}
              <div className="lg:col-span-2 flex flex-col gap-6">
                 <div className="flex flex-col gap-4">
                    <h3 className="text-xl font-bold text-white">Thông tin cá nhân</h3>
                    <p className="text-[#9b92c9] text-sm">Quản lý thông tin cá nhân của bạn, bao gồm số điện thoại và địa chỉ email để liên hệ.</p>
                 </div>

                 <div className="bg-[#1e1b2e] border border-[#3b3267] rounded-2xl p-6 flex flex-col gap-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <label className="flex flex-col gap-2">
                            <span className="text-sm font-medium text-white">Tên</span>
                            <input className="w-full rounded-lg bg-[#141122] border border-[#3b3267] text-white focus:border-primary focus:ring-1 focus:ring-primary h-12 px-4 placeholder:text-gray-600 outline-none transition-colors" type="text" defaultValue="Alex"/>
                        </label>
                        <label className="flex flex-col gap-2">
                            <span className="text-sm font-medium text-white">Họ</span>
                            <input className="w-full rounded-lg bg-[#141122] border border-[#3b3267] text-white focus:border-primary focus:ring-1 focus:ring-primary h-12 px-4 placeholder:text-gray-600 outline-none transition-colors" type="text" defaultValue="Doe"/>
                        </label>
                    </div>

                    <label className="flex flex-col gap-2">
                        <span className="text-sm font-medium text-white">Địa chỉ Email</span>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-[#9b92c9] text-[20px]">mail</span>
                            <input className="w-full rounded-lg bg-[#141122] border border-[#3b3267] text-white focus:border-primary focus:ring-1 focus:ring-primary h-12 pl-12 pr-4 placeholder:text-gray-600 outline-none transition-colors" type="email" defaultValue="alex.doe@ttchat.com"/>
                        </div>
                    </label>

                    <label className="flex flex-col gap-2">
                        <span className="text-sm font-medium text-white">Giới thiệu</span>
                        <textarea className="w-full rounded-lg bg-[#141122] border border-[#3b3267] text-white focus:border-primary focus:ring-1 focus:ring-primary min-h-[100px] p-4 placeholder:text-gray-600 outline-none resize-none transition-colors" defaultValue="Đam mê xây dựng trải nghiệm người dùng tuyệt vời."></textarea>
                        <span className="text-xs text-[#9b92c9] text-right">Còn lại 240 ký tự</span>
                    </label>

                    <div className="flex justify-end pt-2">
                        <button className="px-8 py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-colors shadow-lg shadow-primary/25 cursor-pointer">
                            Lưu thay đổi
                        </button>
                    </div>
                 </div>
              </div>

              {/* Right Column: Security & Privacy */}
              <div className="flex flex-col gap-6">
                 <div className="flex flex-col gap-4">
                    <h3 className="text-xl font-bold text-white">Bảo mật & Quyền riêng tư</h3>
                    <p className="text-[#9b92c9] text-sm">Kiểm soát cài đặt bảo mật tài khoản cúa bạn.</p>
                 </div>

                 <div className="flex flex-col gap-4">
                    {/* Toggle Card 1 */}
                    <div className="bg-[#1e1b2e] border border-[#3b3267] rounded-xl p-5 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary flex-shrink-0">
                                <span className="material-symbols-outlined">lock</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-white">Bảo mật 2 lớp</span>
                                <span className="text-xs text-[#9b92c9]">Bảo vệ tài khoản</span>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" defaultChecked className="sr-only peer"/>
                            <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>

                    {/* Toggle Card 2 */}
                    <div className="bg-[#1e1b2e] border border-[#3b3267] rounded-xl p-5 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 flex-shrink-0">
                                <span className="material-symbols-outlined">visibility</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-white">Hiển thị hồ sơ</span>
                                <span className="text-xs text-[#9b92c9]">Công khai với mọi người</span>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" defaultChecked className="sr-only peer"/>
                            <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>

                    {/* Toggle Card 3 */}
                    <div className="bg-[#1e1b2e] border border-[#3b3267] rounded-xl p-5 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 flex-shrink-0">
                                <span className="material-symbols-outlined">notifications_active</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-white">Thông báo Email</span>
                                <span className="text-xs text-[#9b92c9]">Cập nhật sản phẩm</span>
                            </div>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer"/>
                            <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>

                    {/* Delete Account */}
                    <div className="mt-4 pt-4 border-t border-[#3b3267]">
                        <button className="w-full py-3 border border-red-500/30 hover:bg-red-500/10 text-red-500 text-sm font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer">
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                            Vô hiệu hóa tài khoản
                        </button>
                    </div>
                 </div>
              </div>
            </section>

            {/* Active Sessions (Footer Section) */}
            <section className="mb-10">
                <div className="flex flex-col gap-4">
                    <h3 className="text-xl font-bold text-white">Phiên hoạt động</h3>
                    <div className="bg-[#1e1b2e] border border-[#3b3267] rounded-2xl overflow-hidden">
                        <div className="p-4 md:p-6 flex items-center justify-between border-b border-[#3b3267]/50">
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-[#9b92c9] text-[28px]">desktop_windows</span>
                                <div className="flex flex-col">
                                    <span className="text-white font-medium">Macbook Pro 16"</span>
                                    <span className="text-[#9b92c9] text-sm">Hồ Chí Minh, VN • Chrome • Đang hoạt động</span>
                                </div>
                            </div>
                            <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-bold border border-green-500/20">Hiện tại</span>
                        </div>
                        <div className="p-4 md:p-6 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <span className="material-symbols-outlined text-[#9b92c9] text-[28px]">smartphone</span>
                                <div className="flex flex-col">
                                    <span className="text-white font-medium">iPhone 14 Pro</span>
                                    <span className="text-[#9b92c9] text-sm">Hà Nội, VN • App • 2 giờ trước</span>
                                </div>
                            </div>
                            <button className="text-[#9b92c9] hover:text-white text-sm font-medium transition-colors cursor-pointer">Đăng xuất</button>
                        </div>
                    </div>
                </div>
            </section>

          </div>
        </div>
      </main>
    </div>
  );
}
