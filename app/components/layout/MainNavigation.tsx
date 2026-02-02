'use client';

import Link from 'next/link';

export default function MainNavigation() {
  return (
    <aside className="w-64 flex-shrink-0 border-r border-border-dark bg-[#141122] flex flex-col justify-between p-4 hidden md:flex">
      <div className="flex flex-col gap-8">
        {/* Branding */}
        <div className="flex items-center gap-3 px-2">
          <div className="bg-primary aspect-square rounded-lg size-10 flex items-center justify-center text-white">
            <span className="material-symbols-outlined filled">chat_bubble</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-white text-lg font-bold leading-tight">TTChat</h1>
            <p className="text-text-secondary text-xs font-normal">Internal Messenger</p>
          </div>
        </div>
        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          <Link 
            href="/" 
            className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#292348] hover:bg-[#342c5a] transition-colors group"
          >
            <span className="material-symbols-outlined filled text-white">chat</span>
            <p className="text-white text-sm font-medium">Trò chuyện</p>
          </Link>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#292348] transition-colors group text-text-secondary hover:text-white">
            <span className="material-symbols-outlined group-hover:text-white">group</span>
            <p className="text-sm font-medium">Đội nhóm</p>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#292348] transition-colors group text-text-secondary hover:text-white">
            <span className="material-symbols-outlined group-hover:text-white">calendar_today</span>
            <p className="text-sm font-medium">Lịch</p>
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#292348] transition-colors group text-text-secondary hover:text-white">
            <span className="material-symbols-outlined group-hover:text-white">folder</span>
            <p className="text-sm font-medium">Tài liệu</p>
          </a>
        </nav>
      </div>
      <div className="flex flex-col gap-2">
        <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-[#292348] transition-colors group text-text-secondary hover:text-white">
          <span className="material-symbols-outlined group-hover:text-white">settings</span>
          <p className="text-sm font-medium">Cài đặt</p>
        </a>
        <div className="flex items-center gap-3 px-3 py-2 mt-4 border-t border-border-dark pt-4">
          <div 
            className="size-8 rounded-full bg-cover bg-center" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC6BWhMxop_ukTmrH2D6eaLJwU7ckqvnzNW8lmnfgI7kqmqEi0LnyTDCLxN3NojHk2j0S8pKQ9ujIq4a5DuNsFhhR9yU1UbUu3ECEEdF-YWFmFSIw-roTQkCrjAO2oN4ei5GxC9mWxgQYMdsZJ_2phYLO_xwVFsx-HQEm_TMNokopWDY16AIxUKeglWW0coenIAf4bfVNEZc0MdjBkSYvcCKYXIjqjEsLkq1KNIV4do0M9yQ1xAnBlfeijAzh0A6Wl_3N1TSEcxwRk")'}}
          ></div>
          <div className="flex flex-col">
            <p className="text-white text-sm font-medium">Alex Morgan</p>
            <p className="text-text-secondary text-xs">Trực tuyến</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
