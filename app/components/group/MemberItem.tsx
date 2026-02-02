'use client';

interface MemberItemProps {
  name: string;
  role: string;
  avatarUrl: string;
  statusColor?: string; // hex color or class
  isSelected?: boolean;
  onToggle: () => void;
}

export default function MemberItem({ name, role, avatarUrl, statusColor, isSelected, onToggle }: MemberItemProps) {
  return (
    <label 
      className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors border ${
        isSelected 
        ? 'bg-[#292348]/50 hover:bg-[#292348] border-transparent hover:border-border-dark' 
        : 'hover:bg-[#292348] border-transparent'
      }`}
      onClick={onToggle}
    >
      <div className="flex items-center gap-3">
        <div className="relative">
          <div 
            className="size-10 rounded-full bg-cover bg-center" 
            style={{backgroundImage: `url("${avatarUrl}")`}}
          ></div>
          <div 
            className={`absolute bottom-0 right-0 size-3 border-2 border-[#1e1933] rounded-full`}
            style={{backgroundColor: statusColor || '#9ca3af'}}
          ></div>
        </div>
        <div className="flex flex-col">
          <span className="text-white text-sm font-semibold">{name}</span>
          <span className="text-text-secondary text-xs">{role}</span>
        </div>
      </div>
      <div 
        className={`size-5 rounded border flex items-center justify-center transition-all ${
           isSelected 
           ? 'bg-primary border-none' 
           : 'border-text-secondary hover:border-primary'
        }`}
      >
        {isSelected && (
          <span className="material-symbols-outlined text-white" style={{fontSize: '16px'}}>check</span>
        )}
      </div>
    </label>
  );
}
