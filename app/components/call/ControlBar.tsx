'use client';

import { useState } from 'react';

export default function ControlBar() {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-4">
      <div className="glass-panel flex items-center gap-2 p-2 rounded-xl shadow-2xl shadow-black/50 bg-[#101622]/80 backdrop-blur-xl border border-white/5">
        {/* Audio Toggle */}
        <button 
            onClick={() => setIsMuted(!isMuted)}
            className={`group relative flex items-center justify-center w-12 h-12 rounded-lg transition-all hover:scale-105 active:scale-95 cursor-pointer ${isMuted ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : 'bg-[#232f48] hover:bg-[#2d3b55] text-white'}`}
        >
          <span className="material-symbols-outlined text-[24px]">{isMuted ? 'mic_off' : 'mic'}</span>
          <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">
            {isMuted ? 'Bật mic' : 'Tắt tiếng'}
          </span>
        </button>

        {/* Video Toggle */}
        <button 
            onClick={() => setIsVideoOff(!isVideoOff)}
            className={`group relative flex items-center justify-center w-12 h-12 rounded-lg transition-all hover:scale-105 active:scale-95 cursor-pointer ${isVideoOff ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : 'bg-[#232f48] hover:bg-[#2d3b55] text-white'}`}
        >
          <span className="material-symbols-outlined text-[24px]">{isVideoOff ? 'videocam_off' : 'videocam'}</span>
          <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">
            {isVideoOff ? 'Bật camera' : 'Tắt camera'}
          </span>
        </button>

        {/* Screen Share */}
        <button className="group relative flex items-center justify-center w-12 h-12 rounded-lg bg-[#232f48] hover:bg-[#2d3b55] text-white transition-all hover:scale-105 active:scale-95 cursor-pointer">
          <span className="material-symbols-outlined text-[24px]">present_to_all</span>
          <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">Chia sẻ màn hình</span>
        </button>

        <div className="w-px h-8 bg-white/10 mx-1"></div>

        {/* Reactions */}
        <button className="group relative flex items-center justify-center w-12 h-12 rounded-lg bg-transparent hover:bg-white/10 text-white transition-all hover:scale-105 active:scale-95 cursor-pointer">
          <span className="material-symbols-outlined text-[24px]">add_reaction</span>
          <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">Cảm xúc</span>
        </button>

        {/* More Options */}
        <button className="group relative flex items-center justify-center w-12 h-12 rounded-lg bg-transparent hover:bg-white/10 text-white transition-all hover:scale-105 active:scale-95 cursor-pointer">
          <span className="material-symbols-outlined text-[24px]">more_vert</span>
          <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">Thêm</span>
        </button>

        <div className="w-px h-8 bg-white/10 mx-1"></div>

        {/* End Call */}
        <button className="flex items-center gap-2 px-6 h-12 rounded-lg bg-red-500 hover:bg-red-600 text-white font-bold text-sm tracking-wide transition-all hover:scale-105 shadow-lg shadow-red-500/20 active:scale-95 ml-2 cursor-pointer">
          <span className="material-symbols-outlined text-[20px] fill-current">call_end</span>
          <span>Kết thúc</span>
        </button>
      </div>
    </div>
  );
}
