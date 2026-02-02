'use client';

interface MessageBubbleProps {
  isMe: boolean;
  message: string;
  time: string;
  senderName?: string;
  avatarUrl?: string;
  status?: 'sent' | 'received' | 'read';
}

export default function MessageBubble({ isMe, message, time, senderName, avatarUrl, status }: MessageBubbleProps) {
  if (isMe) {
    return (
      <div className="flex items-end gap-3 max-w-[80%] ml-auto justify-end group">
        <div className="flex flex-col gap-1 items-end">
          <div className="flex items-baseline gap-2 pr-1">
            <span className="text-slate-400 dark:text-slate-500 text-[10px]">{time}</span>
            <span className="text-slate-600 dark:text-[#9b92c9] text-xs font-medium">Bạn</span>
          </div>
          <div className="px-4 py-3 bg-primary text-white rounded-2xl rounded-br-sm text-[15px] leading-relaxed shadow-md">
            {message}
          </div>
          {status && (
            <div className="text-primary dark:text-primary text-[10px] flex items-center gap-0.5">
              <span className="material-symbols-outlined text-[14px]">
                {status === 'read' ? 'done_all' : 'check'}
              </span> 
              {status === 'read' ? 'Đã xem' : 'Đã gửi'}
            </div>
          )}
        </div>
        <div 
          className="bg-center bg-no-repeat bg-cover rounded-full size-8 shrink-0 mb-1" 
          style={{backgroundImage: `url("${avatarUrl}")`}}
        ></div>
      </div>
    );
  }

  return (
    <div className="flex items-end gap-3 max-w-[80%] mr-auto group">
      <div 
        className="bg-center bg-no-repeat bg-cover rounded-full size-8 shrink-0 mb-1" 
        style={{backgroundImage: `url("${avatarUrl}")`}}
      ></div>
      <div className="flex flex-col gap-1 items-start">
        <div className="flex items-baseline gap-2 pl-1">
          <span className="text-slate-600 dark:text-[#9b92c9] text-xs font-medium">{senderName}</span>
          <span className="text-slate-400 dark:text-slate-500 text-[10px]">{time}</span>
        </div>
        <div className="px-4 py-3 bg-bubble-light dark:bg-bubble-dark text-slate-900 dark:text-white rounded-2xl rounded-bl-sm text-[15px] leading-relaxed shadow-sm">
          {message}
        </div>
      </div>
    </div>
  );
}
