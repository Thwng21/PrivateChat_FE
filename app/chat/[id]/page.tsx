'use client';

import MessageBubble from '../../components/chat/MessageBubble';
import ChatHeader from '../../components/chat/ChatHeader';
import ChatInput from '../../components/chat/ChatInput';

export default function ActiveChatPage() {
  return (
    <div className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark relative h-screen">
       <ChatHeader />
       
       {/* Messages Stream */}
       <div className="flex-1 overflow-y-auto px-6 py-6 custom-scrollbar flex flex-col gap-4">
          {/* Date Separator */}
          <div className="flex justify-center pb-2">
            <span className="text-slate-400 dark:text-[#9b92c9] text-xs font-medium bg-gray-200 dark:bg-[#292348] px-3 py-1 rounded-full">Hôm nay</span>
          </div>

          <MessageBubble 
            isMe={false}
            senderName="Sarah Jenkins"
            time="10:02 AM"
            message="Hey! Bạn đã có báo cáo Q3 chưa?"
            avatarUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBCfZfIuttAbMo8nVGCyAs2PtBSylewV4mNfH-P9hbVrAF45Ls7IwE2tYJTrrwsE_g94VAW84SeBn7FvwpZEpzVE-4t4s3xKJpoygf2_XMvt7JbII6XqW373R_gDej0v6ruajWAVU7OCxp3uzjn1zIOU4Fi3RzjDxDKiaugbGgYBOoitr4NP2XJsE993lKFYquR8Z_BBnk4P74u9n7Opu-cipM9vcy0GWdC5nAKe7AwqblWH7VcYaYMa4b-by8qq_a6SNMKfkGvzSU"
          />

          <MessageBubble 
            isMe={true}
            time="10:04 AM"
            message="Sắp xong rồi. Đang chốt lại mấy biểu đồ."
            status="read"
            avatarUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuDE42aLdtYEcC1D8zf7ioXXxzK5g1UkDl9TJC8OOlPsF2NpWUqr161s2s-_Aqyxl1na5nYG-plEc2_YucEn1-QPxHrchliNWPTj2HbxOK7quGfb34CXTiYSO9dDBcyTpmlaBMmvM1Mar2YD7Lk-XKn2WTdftGvPU1IbJiidK4QqwkzPiNRiOXzY5uBQy2UQWqkS6w9ZnoMy2aDrTthmy3ejxmTsZI60YBAI2NfNlSwDA5ilWcUafnTLRibULUByvxVvj-tGs_21u80"
          />

           <MessageBubble 
            isMe={true}
            time="10:04 AM"
            message="Gửi qua trong 5 phút nữa nhé."
            status="sent"
            avatarUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuDE42aLdtYEcC1D8zf7ioXXxzK5g1UkDl9TJC8OOlPsF2NpWUqr161s2s-_Aqyxl1na5nYG-plEc2_YucEn1-QPxHrchliNWPTj2HbxOK7quGfb34CXTiYSO9dDBcyTpmlaBMmvM1Mar2YD7Lk-XKn2WTdftGvPU1IbJiidK4QqwkzPiNRiOXzY5uBQy2UQWqkS6w9ZnoMy2aDrTthmy3ejxmTsZI60YBAI2NfNlSwDA5ilWcUafnTLRibULUByvxVvj-tGs_21u80"
          />

          <MessageBubble 
            isMe={false}
            senderName="Sarah Jenkins"
            time="10:05 AM"
            message="Tuyệt vời, cảm ơn! À, bạn check giúp bản draft design trang chủ chưa? Tôi gửi mail rồi đó."
            avatarUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBCfZfIuttAbMo8nVGCyAs2PtBSylewV4mNfH-P9hbVrAF45Ls7IwE2tYJTrrwsE_g94VAW84SeBn7FvwpZEpzVE-4t4s3xKJpoygf2_XMvt7JbII6XqW373R_gDej0v6ruajWAVU7OCxp3uzjn1zIOU4Fi3RzjDxDKiaugbGgYBOoitr4NP2XJsE993lKFYquR8Z_BBnk4P74u9n7Opu-cipM9vcy0GWdC5nAKe7AwqblWH7VcYaYMa4b-by8qq_a6SNMKfkGvzSU"
          />

          {/* Typing Indicator */}
          <div className="flex items-end gap-3 max-w-[80%] mr-auto group animate-pulse">
            <div 
              className="bg-center bg-no-repeat bg-cover rounded-full size-8 shrink-0 mb-1 opacity-70" 
              style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAEAsEa9fZS8PC0JJDbB9JHvrThF-x0uHoFOXC5PpP3uN4tPO49jr9_fLl99hah5o7iQktDxbvMfxo-MknTneoQa31Q0hASrhO1zs7ngdpBbURgIYi7l7FAJGj4zLUB0lUt7os2APHPuj27DSmyvOjyV1pO70S0iGY5vo-fZBPhF7wX34gQwcSkwQOA2K2Dyq0AyzyR0x8eaLtjag294PV5TvejLNnswaL9LspwDozW5WGYuv_s-ocxDAJbZQUh-KT9SDuwhbpMsBg")'}}
            ></div>
            <div className="px-4 py-3 bg-bubble-light dark:bg-bubble-dark rounded-2xl rounded-bl-sm flex items-center gap-1">
              <div className="size-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="size-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="size-1.5 bg-slate-500 rounded-full animate-bounce"></div>
            </div>
          </div>
       </div>

       <ChatInput />
    </div>
  );
}
