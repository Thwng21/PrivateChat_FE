'use client';

interface ChatItemProps {
  name: string;
  avatarUrl?: string; // Optional if using initial fallback
  initials?: string;  // Fallback if no avatar
  message: string;
  time: string;
  isOnline?: boolean;
  isActive?: boolean;
  unreadCount?: number;
}

export default function ChatItem({ 
  name, 
  avatarUrl, 
  initials,
  message, 
  time, 
  isOnline, 
  isActive, 
  unreadCount 
}: ChatItemProps) {
  return (
    <button 
      className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all group cursor-pointer ${
        isActive 
          ? 'bg-primary/10 border border-primary/20 dark:border-transparent' 
          : 'hover:bg-slate-100 dark:hover:bg-[#292348]/50'
      }`}
    >
      <div className="relative shrink-0">
        {avatarUrl ? (
          <div 
            className="bg-center bg-no-repeat bg-cover rounded-full h-10 w-10" 
            style={{backgroundImage: `url("${avatarUrl}")`}}
          ></div>
        ) : (
           <div className="flex items-center justify-center rounded-full h-10 w-10 bg-indigo-500/20 text-indigo-400 dark:text-indigo-300 font-bold text-sm">
              {initials}
           </div>
        )}
        
        {isOnline !== undefined && (
          <span className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-sidebar-dark ${isOnline ? 'bg-emerald-500' : 'bg-gray-400'}`}></span>
        )}
      </div>

      <div className="flex flex-1 flex-col items-start min-w-0">
        <div className="flex w-full justify-between items-baseline mb-0.5">
          <p className={`text-sm truncate ${isActive ? 'text-slate-900 dark:text-white font-bold' : 'text-slate-900 dark:text-white font-medium'}`}>
            {name}
          </p>
          <p className={`${isActive ? 'text-primary' : 'text-slate-400 dark:text-text-secondary'} text-[10px] font-normal shrink-0`}>
            {time}
          </p>
        </div>
        <p className={`text-xs truncate w-full text-left ${isActive ? 'text-slate-600 dark:text-slate-300' : 'text-slate-500 dark:text-text-secondary group-hover:text-slate-700 dark:group-hover:text-slate-300'}`}>
          {message}
        </p>
      </div>

      {unreadCount ? (
        <div className="h-4 w-4 rounded-full bg-primary flex items-center justify-center shrink-0">
          <span className="text-[9px] text-white font-bold">{unreadCount}</span>
        </div>
      ) : isActive ? (
        <div className="h-2 w-2 rounded-full bg-primary shrink-0"></div>
      ) : null}
    </button>
  );
}
