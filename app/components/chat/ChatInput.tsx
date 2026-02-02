'use client';

export default function ChatInput() {
  return (
    <div className="p-6 bg-surface-light dark:bg-surface-dark border-t border-gray-200 dark:border-[#292348]">
      <div className="flex items-end gap-3">
        <button className="flex items-center justify-center size-12 rounded-full bg-gray-100 dark:bg-[#292348] text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-white transition-colors shrink-0 cursor-pointer">
          <span className="material-symbols-outlined">attach_file</span>
        </button>
        <div className="flex-1 bg-gray-100 dark:bg-[#292348] rounded-xl flex items-center px-4 py-3 gap-2 border border-transparent focus-within:border-primary/50 transition-colors">
          <span className="material-symbols-outlined text-slate-400">sentiment_satisfied</span>
          <input 
            className="flex-1 bg-transparent border-none text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-0 text-base font-normal outline-none" 
            placeholder="Nhập tin nhắn..." 
            type="text"
          />
        </div>
        <button className="flex items-center justify-center size-12 rounded-full bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary/90 transition-all shrink-0 cursor-pointer">
          <span className="material-symbols-outlined fill-current">send</span>
        </button>
      </div>
      <div className="text-center mt-2">
        <p className="text-[10px] text-slate-400 dark:text-slate-600">Nhấn Enter để gửi</p>
      </div>
    </div>
  );
}
