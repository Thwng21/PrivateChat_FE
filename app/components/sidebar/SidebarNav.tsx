'use client';

export default function SidebarNav() {
  return (
    <nav className="flex flex-col gap-2 flex-1">
      <div className="flex items-center gap-3 px-3 py-3 rounded-lg bg-primary/10 dark:bg-[#292348] cursor-pointer transition-colors">
        <span className="material-symbols-outlined text-primary dark:text-white">chat</span>
        <p className="text-primary dark:text-white text-sm font-medium leading-normal">Trò chuyện</p>
      </div>
      <div className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-[#292348]/50 cursor-pointer transition-colors group">
        <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white">call</span>
        <p className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-normal group-hover:text-slate-900 dark:group-hover:text-white">Cuộc gọi</p>
      </div>
      <div className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-[#292348]/50 cursor-pointer transition-colors group">
        <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white">group</span>
        <p className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-normal group-hover:text-slate-900 dark:group-hover:text-white">Danh bạ</p>
      </div>
      <div className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-[#292348]/50 cursor-pointer transition-colors group">
        <span className="material-symbols-outlined text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white">settings</span>
        <p className="text-slate-700 dark:text-slate-300 text-sm font-medium leading-normal group-hover:text-slate-900 dark:group-hover:text-white">Cài đặt</p>
      </div>
    </nav>
  );
}
