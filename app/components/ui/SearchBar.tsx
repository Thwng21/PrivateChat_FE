'use client';

export default function SearchBar() {
  return (
    <div className="px-5 py-4">
      <label className="relative flex w-full items-center">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400 dark:text-text-secondary">
          <span className="material-symbols-outlined text-[20px]">search</span>
        </div>
        <input 
          className="w-full rounded-lg bg-slate-100 dark:bg-[#292348] border-none py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-text-secondary focus:ring-2 focus:ring-primary focus:outline-none transition-all" 
          placeholder="Tìm kiếm cuộc trò chuyện..." 
          type="text"
        />
      </label>
    </div>
  );
}
