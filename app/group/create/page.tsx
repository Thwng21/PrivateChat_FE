'use client';

import { useState } from 'react';
import Link from 'next/link';
import MainNavigation from '../../components/layout/MainNavigation';
import MemberItem from '../../components/group/MemberItem';

const mockMembers = [
  { id: 1, name: "Sarah Jenkins", role: "Product Designer", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoan6iKjb30FxV0BejNP2PbBKEcq3nhzG0xeJO23ZIDuYYsHeKjmm8hU5RUS-ZaVW9MFErbtOGDSKA_ZErlelhKtRX0yGPSGu1xBUsgg9Vj2tVg6h37mv8hN9x-sLFeV5lQ3XEzrgSyP0HgefZmvx5mVH3vfU-S2F8Rue2qNu5QZootTtB7vlTQYldSrLho548UsS9vQXXpPRZ1tFerJPAhQLefv8dDGwL93Lr76FTa5_-ZDZ2uFxBeX77yU0BkI2CymiCbWW9HV0", status: "#22c55e" },
  { id: 2, name: "Mike Ross", role: "Frontend Developer", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAFgZQaBLbhrP2cLt-2wURXowubyqNlzw87n5TdUcVQRPJV8b3vUCpIqqV2B9Qq8lLZnkoWjW57ybtFwKpBAfhL3hQYaq_9__mBwEAjoXc8m5k7oyTRDIAthMlE_Xi1mbnRPZ9DII8oxUT48h7BIbombRd3iCwbhLUfuKCtEkYKoG1h9p16G5XA2NWXpGvKmMwmFakPC8D_uDmwIZTPWo5Y6XeGH0cTSJS194BV7Cci7y_oCu7u_W8xfBGu_BruBc6-B_Xkq0_tLhM", status: "#6b7280" },
  { id: 3, name: "Joseph Gonzalez", role: "Project Manager", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCL_tOLsLorC8Q9XUrr5rmMnDv_LsLGFgRZ--ody6SVJL3nbW61_jHygb2dZq_b-87eUzu7SLn7YORRaC3GeSnn8_dPPHDLb1y2UjDWl5MG6wTQlNBbWokx4tBhgnkXnC2uwC0lHoiGv8NiAGZloICyBnYKfo-yyn6FK7TstHaY54AJf_rHvc_QUFQnEdr2ui2yY60-fNBHKZuIGcatDPCxT80iSbChb6z29HqRzjaTi6aOOBza6vXnSjroEI8BpeS-lsvAK9trRYk", status: "#22c55e" },
  { id: 4, name: "Anita Cruz", role: "UX Researcher", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_xthFNpvOjgTK4SaM37JogxXKArSpYu7uUKZh1afVXgkC6xBc2gWsCgedvvrOvtB9VUG_gDV79bBHAQgU-_wzitYpED--3-dVkg0MJk0qBvlHSHYl4OOlfzTw2iGmunLK7GrC9UE8TeAHCijAbqd-x182x3z5muDo-xES2H1y_tWNjVb_DJVD-hvun5oRguqOTnI1DCjRPEx9TlZnU97Oc2rNuEKD3XjHiPWKjGyetZw33ZyNKukmsGkU_5E6ATnhkSsTQ5N_MHY", status: "#f59e0b" },
  { id: 5, name: "David Chen", role: "Marketing Lead", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDc3fDmQbfBLTvJ60ukaHfXLPEgoY1Dbbu1_BWBEfC2S7JYyDqTfROp5-sRFc2iy53Ul5k5J6KT7zivVWU4U4hLxUH9B22bICobnfu_6dYRvdCLq0JAC2qg3wXi0ULi3Du8YgLF5k4PPEwlXLLpgLla47YN0LDqWt0qljCH_nDOdiZkZZb2hzoEF_Gk04RUIs5Sx1R9ggE7xFyjAYiNhk9yjcXN0MoJ7vDl3v1Ze3Gr4ShZaxqzo70JOCn-e8a7X1KW2Wg-Rp_7KhY", status: "#6b7280" },
];

export default function CreateGroupPage() {
  const [selectedMembers, setSelectedMembers] = useState<number[]>([1, 2]);

  const toggleMember = (id: number) => {
    setSelectedMembers(prev => 
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    );
  };

  const getSelectedMemberDetails = () => {
    return mockMembers.filter(m => selectedMembers.includes(m.id));
  };

  return (
    <div className="flex h-screen w-full font-display">
      <MainNavigation />
      
      {/* Main Content Area with Overlay Look */}
      <main className="flex-1 relative flex items-center justify-center p-4 md:p-8 overflow-hidden bg-background-light dark:bg-background-dark">
        {/* Abstract background pattern */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none" 
          style={{
            backgroundImage: "radial-gradient(#3713ec 1px, transparent 1px)",
            backgroundSize: "32px 32px"
          }}
        ></div>

        {/* Create Group Modal/Card */}
        <div className="relative w-full max-w-2xl bg-[#1e1933] rounded-xl border border-border-dark shadow-2xl flex flex-col max-h-[90vh] z-10">
          
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border-dark">
            <h2 className="text-white text-xl font-bold">Tạo nhóm mới</h2>
            <Link href="/" className="text-text-secondary hover:text-white transition-colors cursor-pointer">
              <span className="material-symbols-outlined">close</span>
            </Link>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-8">
            
            {/* Top Section: Avatar & Name */}
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              {/* Avatar Upload */}
              <div className="flex-shrink-0 group cursor-pointer">
                <div className="w-20 h-20 rounded-full bg-[#292348] border-2 border-dashed border-border-dark group-hover:border-primary group-hover:bg-[#342c5a] transition-all flex items-center justify-center relative overflow-hidden">
                  <span className="material-symbols-outlined text-text-secondary group-hover:text-white transition-colors" style={{fontSize: '28px'}}>add_a_photo</span>
                  <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center">
                    <span className="text-white text-[10px] font-bold uppercase tracking-wider">Tải lên</span>
                  </div>
                </div>
              </div>
              
              {/* Name Input */}
              <div className="flex-1 w-full">
                <label className="block text-white text-sm font-medium mb-2">Tên nhóm</label>
                <input 
                  className="w-full bg-[#131022] border border-border-dark rounded-lg px-4 py-3 text-white placeholder-text-secondary focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
                  placeholder="Ví dụ: Chiến dịch Marketing Q4" 
                  type="text"
                />
              </div>
            </div>

            {/* Member Selection Section */}
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-end">
                <label className="block text-white text-sm font-medium">Thêm thành viên</label>
                <span className="text-text-secondary text-xs">{selectedMembers.length} được chọn</span>
              </div>

              {/* Search & Chips Container */}
              <div className="bg-[#131022] border border-border-dark rounded-lg p-2 focus-within:ring-1 focus-within:ring-primary/50 transition-all">
                
                {/* Chips Row */}
                <div className="flex flex-wrap gap-2 px-2 pt-1 pb-2 border-b border-border-dark/50 mb-2">
                  {getSelectedMemberDetails().map(member => (
                    <div key={member.id} className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-primary/20 border border-primary/40 text-primary-50">
                      <div 
                        className="size-5 rounded-full bg-cover" 
                        style={{backgroundImage: `url("${member.avatar}")`}}
                      ></div>
                      <span className="text-sm font-medium text-white">{member.name}</span>
                      <button 
                        onClick={() => toggleMember(member.id)}
                        className="text-primary-200 hover:text-white transition-colors flex items-center cursor-pointer"
                      >
                        <span className="material-symbols-outlined" style={{fontSize: '16px'}}>close</span>
                      </button>
                    </div>
                  ))}
                </div>

                {/* Search Input */}
                <div className="flex items-center px-2 pb-1">
                  <span className="material-symbols-outlined text-text-secondary mr-2">search</span>
                  <input 
                    className="w-full bg-transparent border-none text-white placeholder-text-secondary focus:ring-0 text-sm p-0 outline-none" 
                    placeholder="Tìm kiếm theo tên hoặc vai trò..."
                  />
                </div>
              </div>

              {/* Member List */}
              <div className="flex flex-col gap-1 max-h-[240px] overflow-y-auto custom-scrollbar -mr-2 pr-2">
                {mockMembers.map(member => (
                  <MemberItem 
                    key={member.id}
                    name={member.name}
                    role={member.role}
                    avatarUrl={member.avatar}
                    statusColor={member.status}
                    isSelected={selectedMembers.includes(member.id)}
                    onToggle={() => toggleMember(member.id)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-border-dark flex justify-end items-center gap-4 bg-[#1e1933] rounded-b-xl">
             <Link href="/">
               <button className="px-6 py-2.5 rounded-lg text-white font-medium hover:bg-[#292348] transition-colors text-sm cursor-pointer">
                  Hủy
               </button>
             </Link>
             <button className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium shadow-lg shadow-primary/30 transition-all text-sm cursor-pointer">
               Tạo nhóm
             </button>
          </div>
        </div>
      </main>
    </div>
  );
}
