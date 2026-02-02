'use client';

export default function CallHeader() {
  return (
    <header className="flex items-center justify-between px-6 py-4 absolute top-0 w-full z-10 bg-gradient-to-b from-background-dark/90 to-transparent">
      <div className="flex items-center gap-4 text-white">
        <div className="size-8 flex items-center justify-center bg-primary rounded-lg text-white">
          <span className="material-symbols-outlined text-[20px]">videocam</span>
        </div>
        <div className="flex flex-col">
          <h2 className="text-white text-lg font-bold leading-tight tracking-tight">Họp Tuần - Nhóm Thiết Kế</h2>
          <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
            <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Trực tiếp
            </span>
            <span>•</span>
            <span>04:23</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex -space-x-2 mr-4">
          <img alt="" className="inline-block h-8 w-8 rounded-full ring-2 ring-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaXkcLfnMfkvw15aswxTQiTfiTw5YfPk53SiweUgNWHyhFOr3dvgq3W9DOZCXmN9enWZPDwmwGtOHxWu5690AL5l4Hi7HqCDZfC1hhqztYIaGRQbtGM9SeVsa1orNiVwxXLjA6YS7gRS1pBXw6oBs6J5icWIjguGzajMMyzHaKMyYmpCpaz5R4wpqQka_otKV4j5N44RAjjYbT4rW_pFGBqtp-BqmmOzgI47oQ9RlzxMvFzwFArZwXc4YYm-91XcImYakZ7wF2c5g"/>
          <img alt="" className="inline-block h-8 w-8 rounded-full ring-2 ring-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg-Y0uml-7L_7jgFvGufcZ-RMytTVoHYIlYvc6p1KkUd81w5_an6i5jsc90MYvZB93QvSQkLYzYWNdd6x9noEXwc49738BkSxGFQyHgocOyX4zw_yrSA9HJ-Cc1NQZZYCfJMY89zOWtVu3PPB7MN09rjK8IhL7unQYCI5EezNbsB0VsnBf2KBTxVSZrBd3ukPlKYuhcXkzJ7hKbs3hvBCwc1h8UkxipBmMsOuU21ALovLljs9C3SvAM7LCl5fSR_pde9WWDh5Ee44"/>
          <img alt="" className="inline-block h-8 w-8 rounded-full ring-2 ring-background-dark object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNeJFECQgOnEveXCo239BbGtZaYIqiNVxrGmdqHj8ksVS00H4OXDy-OkphUOOCmN9_e6vcTi3POQKKWfsW5UT18ToUESDrEq6zzILWFxs7O4Gm0r9SaUHN2dh5AAaL4QVRs1HEDWhdupIfgmqd-kF_ISvoImf2sWy5-DO3fgFvh6zBOm-Zp1yvd7ErAeVSNzzy5ISLAwDpZxanMpNg-bIQBpCK5t8fmJAaPkKo7vUXaE2ax9DJz3dof4deyo2x9gHSL5aco0fLFgk"/>
          <div className="flex items-center justify-center h-8 w-8 rounded-full ring-2 ring-background-dark bg-[#232f48] text-xs font-medium text-white">+2</div>
        </div>
        <button className="flex items-center justify-center rounded-lg h-9 w-9 bg-[#232f48] hover:bg-[#2d3b55] text-white transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-[20px]">group</span>
        </button>
        <button className="flex items-center justify-center rounded-lg h-9 w-9 bg-[#232f48] hover:bg-[#2d3b55] text-white transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-[20px]">chat_bubble</span>
        </button>
        <button className="flex items-center justify-center rounded-lg h-9 w-9 bg-[#232f48] hover:bg-[#2d3b55] text-white transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-[20px]">settings</span>
        </button>
      </div>
    </header>
  );
}
