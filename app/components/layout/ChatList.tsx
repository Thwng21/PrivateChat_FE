'use client';

import ChatItem from '../chat/ChatItem';

export default function ChatList() {
  return (
    <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-1 custom-scrollbar">
      {/* Pinned Section */}
      <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-text-secondary opacity-70">
        Đã ghim
      </div>

      <ChatItem 
        name="Team Kỹ Thuật"
        avatarUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuCCKTq6SCYXbW-T0snrPzHkSM2xJM6bUs2EkYPkCt6ZtxJ3TlM5mDtDnJGMkHG_CgOu5uVnmztBoqN1-IfniDsF5dIVYRBH8_ztCkuNsa3fYZN5HHkFNlbf9N3Iki_aVZqXHpKn5snmxtoYnUyDRAowKQTNHtevCPln9BVTcynVfUE76E77gTF8i2db0HTkqYG0489jtMcC8oHX1_ZMhNvP_CBBHtP0Rcv2CvgdOnmTatJCQzE9uifWfLk8hab-oC4wRNcytMw7tdI"
        message="Hey, PR đã sẵn sàng review chưa?"
        time="10:42 AM"
        isActive={true}
      />

      {/* Direct Messages Section */}
      <div className="px-3 py-2 mt-2 text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-text-secondary opacity-70">
        Tin nhắn trực tiếp
      </div>

      <ChatItem 
        name="Sarah Connor"
        avatarUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuC2H1AaHjNb9PpRr8Z5LSsRvNqiXg_eP3j3DsAXGTcIAo2TFtVCn5UJEnV9QA6W0v7k_ad-igroTrOJXtZVUnEo7Cv0hbmzVypZ4VS_gv7RJgVBUOWx3SUz_dTMEZgPslNrkogAR3BHUHpwlcOX9Nh9LWSzQE54qS4MGC0hzZbtCQIJ-iIcN9WrUkFSRQ-elaIlP3tjUAxopvV8REgvQJBMApQhqkO5lz0Ben-IfIZMvYNXRGpBvTeEO3HX8xWPNGQzdASngm5sU8k"
        message="Đi ăn trưa không? Tôi biết quán này ngon."
        time="9:15 AM"
        isOnline={true}
      />

      <ChatItem 
        name="Michael Chen"
        avatarUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuBCLjcmSp2A5yypBMAKRdPVE_0I3dcl1KDjLhX3dScr82zu2Iw9WoJ-o6yDS4N2wXzvG0SprbfPCbftVZazO7rvH4-KE32wf469e96b6CQWyn4c7aaOdyxUmgifKijRq1-1ntxLscUe3seSq6_1XyY7qoKSCs-VX4BK2jiFCejkFDZBTaYURGnyLwx9bcMA0t3a7GuEbxkXNDNsDAIthUxDdphXJjOdk9-nAgfh_7wExMPMkJxhONb-5MF7R8xA7H_9tLvrrLjIXPg"
        message="Đã gửi file thiết kế nhé."
        time="Hôm qua"
        isOnline={false}
      />

      <ChatItem 
        name="Cuộc họp chung"
        initials="AH"
        message="Cuộc họp bắt đầu sau 5 phút nữa!"
        time="T2"
        unreadCount={2}
      />
    </div>
  );
}
