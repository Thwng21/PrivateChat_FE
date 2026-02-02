'use client';

import React from 'react';
import Link from 'next/link';

export default function IncomingCallPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display antialiased overflow-hidden h-screen w-screen selection:bg-primary selection:text-white relative">
      
      {/* Mock Background Application (To demonstrate blur overlay) */}
      <div aria-hidden="true" className="absolute inset-0 grid grid-cols-[80px_300px_1fr] h-full w-full opacity-50 pointer-events-none select-none">
        
        {/* Sidebar Navigation */}
        <div className="bg-[#0f0c1a] border-r border-white/5 flex flex-col items-center py-6 gap-6">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">
            <span className="material-symbols-outlined">chat_bubble</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400">
            <span className="material-symbols-outlined">group</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400">
            <span className="material-symbols-outlined">call</span>
          </div>
          <div 
            className="mt-auto w-8 h-8 rounded-full bg-cover bg-center" 
            style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuArXvwmYtn-6eZY5QN91hJGuUsVWTeogx3Ql2iZWIO7vW5bIYNJSDIpA3KZ-QCHsB4u_s0oHIA0t5SqhM_OqAAyVqCCIwK8Lvv1Sjna03tBGfsyHs2xZjFlj-fpFv-HmY72xxoM8eEwZdAWQyMwqt9pYSaKC921wZiktum0HPdYO8MSXorKBye_he6U1NtSmAggDYCitAvTc6pNIF7Rv-vTVg1uVKVq-9hJkXfkP0k1wqhC6khdXmEK7NdKem7ZFsNwixBg95cCPvQ')"}}
          ></div>
        </div>

        {/* Chat List - Mock */}
        <div className="bg-[#141122] border-r border-white/5 p-4 flex flex-col gap-4">
          <div className="h-10 w-full bg-white/5 rounded-lg mb-2"></div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10"></div>
              <div className="flex-1 space-y-2">
                <div className={`h-3 bg-white/10 rounded ${i === 1 ? 'w-2/3' : i === 2 ? 'w-3/4' : 'w-1/2'}`}></div>
                <div className={`h-2 bg-white/5 rounded ${i === 1 ? 'w-1/2' : i === 2 ? 'w-full' : 'w-2/3'}`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Chat Area - Mock */}
        <div className="bg-[#141122] p-8 flex flex-col gap-6">
           <div className="flex justify-start">
             <div className="max-w-md bg-white/5 p-4 rounded-2xl rounded-tl-none">
               <div className="h-2 w-48 bg-white/10 rounded mb-2"></div>
               <div className="h-2 w-32 bg-white/10 rounded"></div>
             </div>
           </div>
           <div className="flex justify-end">
             <div className="max-w-md bg-primary/20 p-4 rounded-2xl rounded-tr-none">
               <div className="h-2 w-56 bg-primary/40 rounded mb-2"></div>
               <div className="h-2 w-40 bg-primary/40 rounded"></div>
             </div>
           </div>
           <div className="flex justify-start">
             <div className="max-w-md bg-white/5 p-4 rounded-2xl rounded-tl-none">
               <div className="h-2 w-64 bg-white/10 rounded mb-2"></div>
               <div className="h-2 w-56 bg-white/10 rounded"></div>
             </div>
           </div>
        </div>
      </div>

      {/* Modal Backdrop Overlay */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
        
        {/* Modal Container */}
        <div className="relative w-full max-w-sm md:max-w-md flex flex-col items-center">
          
          {/* Glow Effect behind modal */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/20 blur-[60px] rounded-full pointer-events-none"></div>

          {/* Modal Card */}
          <div className="relative w-full bg-[#1e1933] rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden flex flex-col items-center pb-10 pt-12 px-6">
            
            {/* Incoming Call Label */}
            <div className="absolute top-6 flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-xs font-medium tracking-wide text-primary uppercase">TTChat Video</span>
            </div>

            {/* Avatar Section */}
            <div className="relative mb-6 mt-4">
               {/* Ripple Animation Rings */}
               <div className="absolute inset-0 rounded-full border border-white/10 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
               <div className="absolute inset-[-12px] rounded-full border border-white/5 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" style={{animationDelay: '0.5s'}}></div>
               
               {/* Profile Image */}
               <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-[#1e1933] shadow-2xl">
                 <div 
                    className="w-full h-full bg-cover bg-center" 
                    style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDNRNj70v2-BRs2BsLFomwtL9TdwqaXj-Lee2JQ6W1iMQMpKKu8hdmTBymO12K_CeSfHdFLoZ9K4vWecnlGOmjCmgSQi5J4RgN1cnXYLUGr2qhHsqf48VbtHghZs9RPM29C_zCfkEVzYXKay6zI7ZbMF2NnA9fF8ecuBOCf8CFdK8YGUZ718OVWbXB1maLz9KAjmAr3QbekBye53vbzG6zWlSJmKc-27wqjWad0OMXEohMQZP3iXvcL7vWB72XUm-n40RBoitHIQQk')"}}
                 ></div>
               </div>

               {/* Online/Video Badge */}
               <div className="absolute bottom-1 right-1 bg-green-500 rounded-full p-1.5 border-[3px] border-[#1e1933] shadow-sm flex items-center justify-center">
                 <span className="material-symbols-outlined text-white text-[16px] leading-none">videocam</span>
               </div>
            </div>

            {/* Caller Info */}
            <div className="text-center space-y-1 mb-10 z-10">
              <h2 className="text-3xl font-bold text-white tracking-tight">Sarah Jenkins</h2>
              <p className="text-[#9b92c9] font-medium text-base animate-pulse-slow">Đang gọi video đến...</p>
            </div>

            {/* Actions Area */}
            <div className="flex items-center gap-8 w-full justify-center z-10">
              
              {/* Decline Button */}
              <div className="flex flex-col items-center gap-2 group">
                <Link href="/">
                    <button className="w-16 h-16 rounded-full bg-red-500/90 hover:bg-red-500 text-white flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-lg shadow-red-500/30 group-hover:shadow-red-500/50 focus:outline-none focus:ring-4 focus:ring-red-500/30 cursor-pointer">
                    <span className="material-symbols-outlined text-[32px]">call_end</span>
                    </button>
                </Link>
                <span className="text-sm font-medium text-white/50 group-hover:text-white/80 transition-colors">Từ chối</span>
              </div>

              {/* Accept Button */}
              <div className="flex flex-col items-center gap-2 group">
                <Link href="/call/1">
                    <button className="relative w-20 h-20 rounded-full bg-green-500 hover:bg-green-400 text-white flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-xl shadow-green-500/40 group-hover:shadow-green-500/60 focus:outline-none focus:ring-4 focus:ring-green-500/30 cursor-pointer">
                    {/* Inner pulse specifically for the 'answer' button urgency */}
                    <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-20"></span>
                    <span className="material-symbols-outlined text-[40px] relative z-10">videocam</span>
                    </button>
                </Link>
                <span className="text-sm font-bold text-white/90 group-hover:text-white transition-colors">Trả lời</span>
              </div>

            </div>

            {/* Secondary Action */}
            <div className="mt-8 z-10">
               <button className="flex items-center gap-2 px-4 py-2 rounded-full text-[#9b92c9] hover:text-white hover:bg-white/5 transition-colors text-sm font-medium cursor-pointer">
                 <span className="material-symbols-outlined text-[20px]">chat</span>
                 Nhắn tin trả lời
               </button>
            </div>

            {/* Sound Wave Visual (Abstract) */}
            <div className="absolute bottom-0 left-0 right-0 h-24 flex items-end justify-center gap-1 opacity-20 pointer-events-none pb-4 px-12 overflow-hidden mask-linear-fade">
               <div className="w-1 bg-primary h-4 animate-[pulse_1s_ease-in-out_infinite]"></div>
               <div className="w-1 bg-primary h-8 animate-[pulse_1.2s_ease-in-out_infinite]"></div>
               <div className="w-1 bg-primary h-12 animate-[pulse_0.8s_ease-in-out_infinite]"></div>
               <div className="w-1 bg-primary h-6 animate-[pulse_1.5s_ease-in-out_infinite]"></div>
               <div className="w-1 bg-primary h-10 animate-[pulse_1.1s_ease-in-out_infinite]"></div>
               <div className="w-1 bg-primary h-14 animate-[pulse_0.9s_ease-in-out_infinite]"></div>
               <div className="w-1 bg-primary h-5 animate-[pulse_1.3s_ease-in-out_infinite]"></div>
               <div className="w-1 bg-primary h-9 animate-[pulse_1s_ease-in-out_infinite]"></div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
