'use client';

import Link from 'next/link';

export default function SidebarFooter() {
  return (
    <div className="p-4 border-t border-slate-100 dark:border-border-dark flex justify-between items-center bg-slate-50 dark:bg-[#181529]/50">
      <button className="flex items-center gap-2 text-slate-500 dark:text-text-secondary hover:text-primary text-sm font-medium transition-colors cursor-pointer">
        <span className="material-symbols-outlined text-[20px]">settings</span>
        <span>Cài đặt</span>
      </button>
      <Link href="/auth/login" className="text-slate-400 dark:text-text-secondary hover:text-red-400 transition-colors cursor-pointer">
        <span className="material-symbols-outlined text-[20px] transform rotate-180">logout</span>
      </Link>
    </div>
  );
}
